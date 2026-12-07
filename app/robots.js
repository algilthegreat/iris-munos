import { INDEXING, SITE_URL } from '@/lib/site';

// Preview: Disallow everything, no sitemap. Public: Allow all + sitemap.
export const dynamic = 'force-static';

export default function robots() {
  if (!INDEXING) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/' }], sitemap: `${SITE_URL}/sitemap.xml` };
}
