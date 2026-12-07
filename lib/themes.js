// One theme per page, no manual switch.
// sombre: Accueil, Créations, Projets culturels (and project detail pages)
// creme : À propos, Transmission, Carnet de voyage, Archives, Presse et contact
import { stripLocale } from '@/i18n/config';

export const DARK_PREFIXES = ['/creations', '/projets-culturels', '/projets'];

export function themeFor(pathname = '/') {
  const p = stripLocale(pathname).path.replace(/\/$/, '') || '/';
  if (p === '/') return 'sombre';
  return DARK_PREFIXES.some((x) => p === x || p.startsWith(x + '/')) ? 'sombre' : 'creme';
}
