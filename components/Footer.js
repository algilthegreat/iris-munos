import Link from 'next/link';
import { NAV, SOCIALS, CONTACT_EMAIL } from '@/lib/site';
import { getDict } from '@/i18n';
import { localize } from '@/i18n/config';

// Footer: always deep brown, whatever the page theme.
export default function Footer({ lang }) {
  const t = getDict(lang).ui;
  const [a, b, c] = t.footer.statement;
  return (
    <footer className="bg-brun text-creme" data-theme="sombre">
      <div className="wrap grid-12 gap-y-14 py-24 lg:py-32">
        <div className="col-span-12 lg:col-span-6">
          <p className="font-serif text-[2.5rem] leading-[1.15] lg:text-6xl">
            {a} <span className="italic text-ocre-clair">{b}</span>
            <br />
            {c}
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link mt-8 inline-block text-lg">
            {CONTACT_EMAIL}
          </a>
        </div>

        <nav aria-label={t.footer.nav} className="col-span-6 lg:col-span-3">
          <p className="t-label text-ocre-clair">{t.footer.pages}</p>
          <ul className="mt-5 space-y-1">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link href={localize(lang, item.path)} className="link-draw inline-flex min-h-11 items-center">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-6 lg:col-span-3">
          <p className="t-label text-ocre-clair">{t.footer.elsewhere}</p>
          <ul className="mt-5 space-y-1">
            {SOCIALS.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="link-draw inline-flex min-h-11 items-center" rel="noopener" target="_blank">
                  {s.label}
                  <span className="sr-only"> {t.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 flex flex-wrap justify-between gap-4 border-t border-creme/20 pt-8 text-sm text-creme/75">
          <p>© {new Date().getFullYear()} Iris Munos</p>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
