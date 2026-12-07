import { INDEXING, SITE_URL, NAV } from '@/lib/site';
import { PROJECTS, projectPath } from '@/data/projects';
import { ARTICLES } from '@/data/carnet';
import { LOCALES, DEFAULT_LOCALE, HTML_LANG, localize } from '@/i18n/config';

export const dynamic = 'force-static';

// No sitemap in preview (404). Generated at build time when VITE_INDEXING=true.
// One <url> per page and language, each listing its translations (hreflang).
export function GET() {
  if (!INDEXING) return new Response('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
  const paths = ['/', ...NAV.map((n) => n.path), ...PROJECTS.map(projectPath), ...ARTICLES.map((a) => `/carnet-de-voyage/${a.slug}`)];
  const today = new Date().toISOString().slice(0, 10);
  const abs = (lang, p) => SITE_URL + localize(lang, p);
  const urls = paths.flatMap((p) =>
    LOCALES.map((lang) => {
      const alts = LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${abs(l, p)}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(DEFAULT_LOCALE, p)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${abs(lang, p)}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`;
    })
  );
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
