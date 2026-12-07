// Static export for GitHub Pages (no Next.js server: no proxy, no API routes, no HTTP headers).
// NEXT_PUBLIC_BASE_PATH = the sub-folder the site lives in ('/iris-munos' on algilthegreat.github.io,
// '' on a custom domain). VITE_INDEXING (in .env.production) stays the indexing switch: it is
// applied through <meta name="robots"> and robots.txt, since GitHub Pages cannot send X-Robots-Tag.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true, // /en/a-propos/ -> en/a-propos/index.html, what GitHub Pages serves
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // our own WebP pipeline (npm run images) + <Photo>
};

export default nextConfig;
