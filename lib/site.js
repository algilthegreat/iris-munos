// Site-wide settings. The indexing switch is read at build time.
export const INDEXING = process.env.VITE_INDEXING === 'true';
export const SITE_URL = (process.env.SITE_URL || 'https://www.example.com').replace(/\/$/, ''); // [À REMPLACER] domaine final

// Sub-folder the site is served from ('' on a custom domain). SITE_URL includes it.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
/** Static files in /public need the base path written by hand (next/link adds it to links). */
export const asset = (p) => `${BASE_PATH}${p}`;

export const SITE = { name: 'Iris Munos', ogImage: '/og.webp' };

// Navigation: label keys in data/i18n/<lang>.js `ui.nav`, paths are the same in every language.
export const NAV = [
  { key: 'about', path: '/a-propos' },
  { key: 'creations', path: '/creations' },
  { key: 'projets', path: '/projets-culturels' },
  { key: 'transmission', path: '/transmission' },
  { key: 'carnet', path: '/carnet-de-voyage' },
  { key: 'archives', path: '/archives' },
  { key: 'contact', path: '/presse-contact' },
];

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/irismunos_official/' },
  { label: 'Facebook', href: 'https://www.facebook.com/irismunosofficial/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@irismunos2907' },
  { label: 'Flickr', href: 'https://www.flickr.com/photos/127176393@N06/' },
  { label: "L'Iris Création", href: 'https://www.liriscreation.com/' },
];

// [À REMPLACER] adresse de contact réelle (masquée sur liriscreation.com)
export const CONTACT_EMAIL = 'contact@example.com';
