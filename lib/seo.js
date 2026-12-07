import { INDEXING, SITE, SITE_URL, SOCIALS } from './site';
import { LOCALES, OG_LOCALE, HTML_LANG, localize } from '@/i18n/config';
import { getDict } from '@/i18n';

/**
 * Page metadata for one language. `path` is the language-neutral path ('/a-propos').
 * Preview (VITE_INDEXING=false): robots noindex,nofollow, no canonical, no social cards.
 * Public (VITE_INDEXING=true): canonical, hreflang alternates, Open Graph, Twitter card.
 */
export function pageMeta({ lang = 'fr', title, description, path = '/', image }) {
  const d = getDict(lang);
  const fullTitle = title ? `${title} · ${SITE.name}` : `${SITE.name} · ${d.site.tagline}`;
  const desc = description || d.site.description;
  const meta = {
    title: fullTitle,
    description: desc,
    robots: INDEXING ? { index: true, follow: true } : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  };
  if (INDEXING) {
    // Absolute URLs: SITE_URL already holds the base path (e.g. https://user.github.io/iris-munos).
    const img = SITE_URL + (image || SITE.ogImage);
    const url = SITE_URL + localize(lang, path);
    meta.alternates = {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], SITE_URL + localize(l, path)])),
        'x-default': SITE_URL + localize('fr', path),
      },
    };
    meta.openGraph = {
      type: 'website',
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      siteName: SITE.name,
      url,
      title: fullTitle,
      description: desc,
      images: [{ url: img, width: 1200, height: 630, type: 'image/webp', alt: d.site.tagline }],
    };
    meta.twitter = { card: 'summary_large_image', title: fullTitle, description: desc, images: [img] };
  }
  return meta;
}

// JSON-LD: Iris as a Person (artist), L'Iris Création as the Organization she founded.
export function personJsonLd(lang = 'fr') {
  const d = getDict(lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#iris`,
        name: 'Iris Munos',
        url: SITE_URL + localize(lang, '/'),
        image: `${SITE_URL}${SITE.ogImage}`,
        description: d.site.description,
        sameAs: SOCIALS.map((s) => s.href),
        founder: { '@id': `${SITE_URL}/#liris` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#liris`,
        name: "L'Iris Création",
        url: 'https://www.liriscreation.com/',
        foundingDate: '2020',
        founder: { '@id': `${SITE_URL}/#iris` },
      },
    ],
  };
}
