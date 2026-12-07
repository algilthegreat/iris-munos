import fr from '@/data/i18n/fr';
import en from '@/data/i18n/en';
import es from '@/data/i18n/es';
import zh from '@/data/i18n/zh';
import hi from '@/data/i18n/hi';
import { DEFAULT_LOCALE } from './config';

const DICTS = { fr, en, es, zh, hi };

/** Server-side dictionary for a language (falls back to French). */
export const getDict = (lang) => DICTS[lang] || DICTS[DEFAULT_LOCALE];

/** fmt('{n} projets', { n: 3 }) -> '3 projets' */
export const fmt = (str, vars = {}) => String(str).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));

/** plural(dict.ui.map, 'count', n) -> countOne / countMany / countNone */
export function plural(group, key, n) {
  if (n === 0 && group[`${key}None`]) return group[`${key}None`];
  return fmt(n === 1 ? group[`${key}One`] : group[`${key}Many`], { n });
}

/** Text of a project in a language, with French as fallback per field. */
export function projectText(lang, slug) {
  return { ...fr.projects[slug], ...(getDict(lang).projects[slug] || {}) };
}

export const countryName = (lang, code) => getDict(lang).countries[code] || fr.countries[code] || code;
export const altFor = (lang, name) => getDict(lang).alt?.[name] ?? fr.alt[name];
