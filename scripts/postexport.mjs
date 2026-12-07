// Runs after `next build` (static export in out/), for GitHub Pages:
// 1. out/index.html: the root sends visitors to their browser's language (/fr/, /en/ ...).
// 2. out/404.html: a 404 in the site's look, worded in the language of the requested URL.
// 3. out/.nojekyll: GitHub Pages must not run Jekyll (it would hide the _next/ folder).
// 4. Preview (VITE_INDEXING=false): no sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const OUT = path.join(ROOT, 'out');
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const envProd = fs.existsSync(path.join(ROOT, '.env.production')) ? fs.readFileSync(path.join(ROOT, '.env.production'), 'utf8') : '';
const INDEXING = (process.env.VITE_INDEXING ?? envProd.match(/^VITE_INDEXING=(.*)$/m)?.[1]) === 'true';
const LOCALES = ['fr', 'en', 'es', 'zh', 'hi'];
const NAMES = { fr: 'Français', en: 'English', es: 'Español', zh: '中文', hi: 'हिन्दी' };

if (!fs.existsSync(path.join(OUT, 'fr', 'index.html'))) {
  console.error('out/fr/index.html missing: run next build first.');
  process.exit(1);
}

// Reuse the built stylesheet(s) and font classes of a real page.
const ref = fs.readFileSync(path.join(OUT, 'fr', 'index.html'), 'utf8');
const css = [...ref.matchAll(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g)].map((m) => `<link rel="stylesheet" href="${m[1]}">`).join('');
const htmlClass = ref.match(/<html[^>]*class="([^"]*)"/)?.[1] || '';
const robots = '<meta name="robots" content="noindex, nofollow">';
const head = (title) =>
  `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>${robots}<link rel="icon" href="${BASE}/icon.svg">${css}`;
const langLinks = LOCALES.map((l) => `<li><a class="link-draw" lang="${l}" href="${BASE}/${l}/">${NAMES[l]}</a></li>`).join('');

// 1. Root: pick the visitor's language, French otherwise.
const index = `<!DOCTYPE html><html lang="fr" class="${htmlClass}" data-theme="sombre"><head>${head('Iris Munos')}
<script>(function(){var L=${JSON.stringify(LOCALES)},c='fr';var n=(navigator.languages||[navigator.language||'']);for(var i=0;i<n.length;i++){var s=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(s)>-1){c=s;break}}location.replace('${BASE}/'+c+'/'+location.search+location.hash)})();</script>
</head><body><main class="wrap flex min-h-svh flex-col justify-center gap-8">
<p class="t-display">Iris Munos</p><ul class="flex flex-wrap gap-6 text-lg">${langLinks}</ul></main></body></html>`;
fs.writeFileSync(path.join(OUT, 'index.html'), index);

// 2. 404 in the site's look; text follows the language segment of the URL.
const T = {
  fr: ['Erreur 404', 'Cette page s’est', 'égarée', 'Revenir à l’accueil'],
  en: ['Error 404', 'This page has', 'wandered off', 'Back to the home page'],
  es: ['Error 404', 'Esta página se ha', 'perdido', 'Volver al inicio'],
  zh: ['错误 404', '这个页面', '迷路了', '返回首页'],
  hi: ['त्रुटि 404', 'यह पृष्ठ', 'रास्ता भटक गया', 'मुखपृष्ठ पर लौटें'],
};
const notFound = `<!DOCTYPE html><html lang="fr" class="${htmlClass}" data-theme="creme"><head>${head('404 · Iris Munos')}</head>
<body><div class="page" data-theme="creme"><main class="wrap flex min-h-svh flex-col justify-center">
<p class="t-label t-accent" id="l"></p><h1 class="t-display mt-6 max-w-[14ch]"><span id="t"></span> <em class="t-accent-display" id="a"></em></h1>
<a class="btn btn-primary mt-12 self-start" id="c" href="${BASE}/fr/"></a></main></div>
<script>(function(){var T=${JSON.stringify(T)};var p=location.pathname.slice(${JSON.stringify(BASE)}.length).split('/')[1];var l=T[p]?p:'fr';var x=T[l];
document.documentElement.lang=l==='zh'?'zh-Hans':l;document.title=x[0]+' · Iris Munos';
document.getElementById('l').textContent=x[0];document.getElementById('t').textContent=x[1];document.getElementById('a').textContent=x[2];
var c=document.getElementById('c');c.textContent=x[3];c.href='${BASE}/'+l+'/';})();</script>
<noscript><p class="wrap"><a href="${BASE}/fr/">Iris Munos</a></p></noscript></body></html>`;
fs.writeFileSync(path.join(OUT, '404.html'), notFound);
fs.rmSync(path.join(OUT, '404'), { recursive: true, force: true });
fs.rmSync(path.join(OUT, '_not-found'), { recursive: true, force: true });

// 3.
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

// 4.
if (!INDEXING) fs.rmSync(path.join(OUT, 'sitemap.xml'), { force: true });

console.log(`postexport: index.html, 404.html, .nojekyll${INDEXING ? '' : ', sitemap removed (preview)'} · base "${BASE}"`);
