// npm run go-live       -> VITE_INDEXING=true  (public: indexable, sitemap, canonical, OG, JSON-LD)
// npm run preview-mode  -> VITE_INDEXING=false (confidential preview: noindex everywhere)
// Writes the switch to .env.production; `npm run deploy` builds with it.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const mode = process.argv[2];
if (!['on', 'off'].includes(mode)) {
  console.error('Usage: node scripts/indexing.mjs on|off');
  process.exit(1);
}
const on = mode === 'on';

const envFile = path.join(ROOT, '.env.production');
let env = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
env = /^VITE_INDEXING=.*$/m.test(env) ? env.replace(/^VITE_INDEXING=.*$/m, `VITE_INDEXING=${on}`) : `${env.trimEnd()}\nVITE_INDEXING=${on}\n`;
fs.writeFileSync(envFile, env);
console.log(`VITE_INDEXING=${on} written to .env.production.`);

if (on) {
  console.log(`
Checklist go-live
  1. Own domain first: on algilthegreat.github.io/iris-munos, robots.txt is not at the root of the
     domain, so search engines ignore it. Buy the domain, then in scripts/deploy.mjs set
     SITE_URL=https://<domain> and NEXT_PUBLIC_BASE_PATH='' and add public/CNAME containing <domain>.
     GitHub > repo > Settings > Pages > Custom domain: <domain>, tick "Enforce HTTPS".
  2. npm run deploy (then commit and push the sources: git add -A; git commit; git push).
  3. Check: npm run test:indexing, then open https://<domain>/robots.txt (Allow: / + Sitemap).
  4. Google Search Console: add the domain property, verify it (DNS TXT record).
  5. Search Console > Sitemaps: submit https://<domain>/sitemap.xml.
`);
} else {
  console.log('Preview mode: run npm run deploy to republish as noindex.');
}
