'use client';
import { usePathname } from 'next/navigation';
import PageShell from '@/components/PageShell';
import Button from '@/components/Button';
import { stripLocale, localize } from '@/i18n/config';

// Short and language-aware without importing every dictionary into the client bundle.
const T = {
  fr: ['Erreur 404', 'Cette page s’est', 'égarée', 'Revenir à l’accueil'],
  en: ['Error 404', 'This page has', 'wandered off', 'Back to the home page'],
  es: ['Error 404', 'Esta página se ha', 'perdido', 'Volver al inicio'],
  zh: ['错误 404', '这个页面', '迷路了', '返回首页'],
  hi: ['त्रुटि 404', 'यह पृष्ठ', 'रास्ता भटक गया', 'मुखपृष्ठ पर लौटें'],
};

export default function NotFound() {
  const { lang } = stripLocale(usePathname() || '/');
  const [label, title, accent, cta] = T[lang] || T.fr;
  return (
    <PageShell theme="creme">
      <section className="wrap flex min-h-[80svh] flex-col justify-center pt-32">
        <p className="t-label t-accent">{label}</p>
        <h1 className="t-display mt-6 max-w-[14ch]">
          {title} <em className="t-accent-display">{accent}</em>
        </h1>
        <Button href={localize(lang, '/')} className="mt-12 self-start">
          {cta}
        </Button>
      </section>
    </PageShell>
  );
}
