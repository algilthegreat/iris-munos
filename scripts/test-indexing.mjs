// npm run test:indexing
// Builds the static export twice, preview (VITE_INDEXING=false) then public (true), serves out/
// like GitHub Pages and checks what a crawler sees. GitHub Pages cannot send an X-Robots-Tag
// header, so the preview relies on <meta name="robots"> and robots.txt.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const NEXT = path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next');
const PORT = 3456;
const BASE_PATH = '/iris-munos';
const SITE = 'https://iris-munos.test' + BASE_PATH;
let BASE = `http://127.0.0.1:${PORT}${BASE_PATH}`;
const PAGES = ['/fr/', '/fr/a-propos/', '/fr/creations/', '/fr/projets/et-si-brel-etait-une-femme/', '/fr/carnet-de-voyage/birmanie/', '/en/', '/es/archives/', '/zh/transmission/', '/hi/presse-contact/'];
let failures = 0;

const ok = (cond, msg) => {
  console.log(`${cond ? '  PASS' : '  FAIL'}  ${msg}`);
  if (!cond) failures++;
};

function build(env) {
  for (const [cmd, args] of [[process.execPath, [NEXT, 'build']], [process.execPath, [path.join(ROOT, 'scripts', 'postexport.mjs')]]]) {
    const r = spawnSync(cmd, args, { cwd: ROOT, env, stdio: 'pipe', encoding: 'utf8' });
    if (r.status !== 0) {
      console.error(r.stdout, r.stderr);
      throw new Error('build failed');
    }
  }
}

async function check(indexing) {
  const env = { ...process.env, VITE_INDEXING: String(indexing), SITE_URL: SITE, NEXT_PUBLIC_BASE_PATH: BASE_PATH };
  console.log(`\n=== VITE_INDEXING=${indexing} (${indexing ? 'production publique' : 'preview'}) ===`);
  build(env);
  process.env.NEXT_PUBLIC_BASE_PATH = BASE_PATH;
  const { createServer } = await import(`./serve.mjs?${indexing}`);
  const port = PORT + (indexing ? 1 : 0); // fresh port: no reused keep-alive socket
  BASE = `http://127.0.0.1:${port}${BASE_PATH}`;
  const server = createServer().listen(port);
  try {
    for (const p of PAGES) {
      const r = await fetch(BASE + p);
      const html = await r.text();
      const metaNoindex = /<meta name="robots" content="[^"]*noindex/.test(html);
      ok(r.status === 200, `${p}: ${r.status}`);
      if (indexing) {
        ok(!metaNoindex, `${p}: no meta robots noindex`);
        ok(html.includes(`<link rel="canonical" href="${SITE}${p}"`), `${p}: canonical ${SITE}${p}`);
        ok(/property="og:image" content="https:\/\/iris-munos\.test\/iris-munos\/og\.webp"/.test(html) && /name="twitter:card"/.test(html), `${p}: Open Graph + Twitter`);
        ok(/<title>[^<]+<\/title>/.test(html) && /<meta name="description"/.test(html), `${p}: title + description`);
        ok(/hreflang="zh-Hans"/i.test(html) && /hreflang="x-default"/i.test(html), `${p}: hreflang alternates`);
      } else {
        ok(metaNoindex, `${p}: <meta name="robots" content="noindex, nofollow">`);
        ok(!/rel="canonical"/.test(html) && !/og:image/.test(html), `${p}: no canonical / social cards`);
      }
    }
    const zh = await (await fetch(BASE + '/zh/')).text();
    ok(/<html lang="zh-Hans"/.test(zh), '/zh/: <html lang="zh-Hans">');
    const root = await (await fetch(BASE + '/')).text();
    ok(/location\.replace\('\/iris-munos\/'/.test(root) && /noindex/.test(root), '/: language redirect page, noindex');
    const nf = await fetch(BASE + '/en/nope/');
    ok(nf.status === 404 && /Erreur 404|Error 404/.test(await nf.text()), '/en/nope/: styled 404');
    const home = await (await fetch(BASE + '/fr/')).text();
    ok(indexing ? /application\/ld\+json/.test(home) : !/application\/ld\+json/.test(home), `JSON-LD ${indexing ? 'present' : 'absent'}`);
    ok(fs.existsSync(path.join(ROOT, 'out', '.nojekyll')), 'out/.nojekyll present');

    const robots = await (await fetch(BASE + '/robots.txt')).text();
    if (indexing) {
      ok(/Allow: \//.test(robots) && !/Disallow: \//.test(robots), 'robots.txt: Allow: /');
      ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt: Sitemap line');
    } else {
      ok(/Disallow: \//.test(robots) && !/Sitemap/.test(robots), 'robots.txt: Disallow: /, no sitemap');
    }
    const sm = await fetch(BASE + '/sitemap.xml');
    if (indexing) {
      const xml = await sm.text();
      const n = (xml.match(/<url>/g) || []).length;
      ok(sm.status === 200 && n >= 100 && xml.includes(`<loc>${SITE}/fr/</loc>`), `sitemap.xml: ${n} URLs`);
    } else {
      ok(sm.status === 404, `sitemap.xml: ${sm.status} (expected 404)`);
    }
  } finally {
    server.closeAllConnections();
    await new Promise((r) => server.close(r));
  }
}

const envProd = fs.readFileSync(path.join(ROOT, '.env.production'), 'utf8');
const committedOn = /^VITE_INDEXING=true$/m.test(envProd);
console.log(`\n=== Committed mode: VITE_INDEXING=${committedOn} ===`);

await check(false);
await check(true);

// leave out/ built in the committed mode
build({ ...process.env, VITE_INDEXING: String(committedOn), SITE_URL: SITE, NEXT_PUBLIC_BASE_PATH: BASE_PATH });

console.log(failures ? `\n${failures} FAIL` : '\nAll indexing checks passed.');
process.exit(failures ? 1 : 0);
