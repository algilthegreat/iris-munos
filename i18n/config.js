// Languages. Every language has its prefix (/fr/a-propos, /en/a-propos ...): the site is a
// static export, so there is no server to serve French at the root. The root page sends
// visitors to their browser's language (scripts/postexport.mjs).
export const LOCALES = ['fr', 'en', 'es', 'zh', 'hi'];
export const DEFAULT_LOCALE = 'fr';

export const LOCALE_NAMES = { fr: 'Français', en: 'English', es: 'Español', zh: '中文', hi: 'हिन्दी' };
export const HTML_LANG = { fr: 'fr', en: 'en', es: 'es', zh: 'zh-Hans', hi: 'hi' };
export const OG_LOCALE = { fr: 'fr_FR', en: 'en_GB', es: 'es_ES', zh: 'zh_CN', hi: 'hi_IN' };

export const isLocale = (x) => LOCALES.includes(x);

/** localize('en', '/a-propos') -> '/en/a-propos/'; localize('fr') -> '/fr/' (trailing slash: static export) */
export function localize(lang, path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  const l = lang || DEFAULT_LOCALE;
  return p === '/' ? `/${l}/` : `/${l}${p.replace(/\/?$/, '/')}`;
}

/** stripLocale('/en/a-propos') -> { lang: 'en', path: '/a-propos' } */
export function stripLocale(pathname = '/') {
  const seg = pathname.split('/')[1];
  if (isLocale(seg)) {
    const rest = pathname.slice(seg.length + 1).replace(/(.)\/$/, '$1') || '/';
    return { lang: seg, path: rest };
  }
  return { lang: DEFAULT_LOCALE, path: pathname || '/' };
}
