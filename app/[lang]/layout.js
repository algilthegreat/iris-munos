import { Cormorant_Garamond, Jost, Noto_Serif_Devanagari, Noto_Sans_Devanagari } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ThemeSync from '@/components/ThemeSync';
import Motion from '@/components/Motion';
import BackToTop from '@/components/BackToTop';
import { INDEXING, SITE_URL, asset } from '@/lib/site';
import { pageMeta, personJsonLd } from '@/lib/seo';
import { LOCALES, HTML_LANG, isLocale } from '@/i18n/config';
import { getDict } from '@/i18n';

// Self-hosted at build time by next/font (no request to Google from the visitor).
// Latin faces are preloaded. Devanagari faces are only downloaded by the
// browser when a page contains those characters (unicode-range). Chinese uses the
// system CJK fonts (PingFang, Microsoft YaHei, Noto CJK): a webfont would weigh ~2 MB.
const cormorant = Cormorant_Garamond({ subsets: ['latin', 'latin-ext'], weight: ['400', '500'], style: ['normal', 'italic'], display: 'swap', variable: '--font-cormorant' });
const jost = Jost({ subsets: ['latin', 'latin-ext'], weight: ['400', '500'], display: 'swap', variable: '--font-jost' });
const serifDeva = Noto_Serif_Devanagari({ subsets: ['devanagari'], weight: ['400', '500'], display: 'swap', preload: false, variable: '--font-serif-deva' });
const sansDeva = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '500'], display: 'swap', preload: false, variable: '--font-sans-deva' });

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { metadataBase: new URL(SITE_URL), ...pageMeta({ lang }), icons: { icon: asset('/icon.svg') } };
}

export const viewport = { themeColor: '#14110F', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang).ui;
  const fonts = [cormorant, jost, serifDeva, sansDeva].map((f) => f.variable).join(' ');

  return (
    <html lang={HTML_LANG[lang]} data-theme="sombre" className={fonts} suppressHydrationWarning>
      <body>
        {/* No boot script: the page theme reaches <html> through CSS :has() (globals.css). */}
        {INDEXING && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }} />}
        <a href="#contenu" className="skip-link">
          {t.skip}
        </a>
        <ThemeSync />
        <Nav labels={{ nav: t.nav, navLabel: t.navLabel, homeLabel: t.homeLabel, menu: t.menu, close: t.close, language: t.language }} />
        <main id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer lang={lang} />
        <BackToTop label={t.toTop} />
        <Motion />
      </body>
    </html>
  );
}
