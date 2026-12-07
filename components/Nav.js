'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/site';
import { LOCALES, LOCALE_NAMES, HTML_LANG, localize, stripLocale } from '@/i18n/config';

// labels: { nav: {...}, navLabel, homeLabel, menu, close, language } for the current language
export default function Nav({ labels }) {
  const pathname = usePathname();
  const { lang, path } = stripLocale(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isCurrent = (p) => path === p || path.startsWith(p + '/');
  const overHero = path === '/' && !scrolled && !open;

  // Compact language menu (disclosure): current code, opens the list of languages.
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  useEffect(() => setLangOpen(false), [pathname]);
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e) => !langRef.current?.contains(e.target) && setLangOpen(false);
    const onKey = (e) => e.key === 'Escape' && setLangOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [langOpen]);
  const code = (l) => (l === 'zh' ? '中文' : l === 'hi' ? 'हि' : l.toUpperCase());

  const Languages = ({ className = '' }) => (
    <div ref={langRef} className={`relative ${className}`}>
      <button
        type="button"
        className="t-label inline-flex min-h-11 items-center gap-1.5 px-1"
        aria-expanded={langOpen}
        aria-controls="lang-menu"
        onClick={() => setLangOpen((o) => !o)}
      >
        <span className="sr-only">{labels.language} : </span>
        {code(lang)}
        <span aria-hidden="true" className={`text-[0.6rem] transition-transform ${langOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      <ul id="lang-menu" hidden={!langOpen} className="absolute right-0 top-full min-w-40 border border-(--rule) bg-(--bg) py-2 text-(--fg) shadow-lg">
        {LOCALES.map((l) => (
          <li key={l}>
            <Link
              href={localize(l, path)}
              hrefLang={HTML_LANG[l]}
              lang={HTML_LANG[l]}
              aria-current={l === lang ? 'true' : undefined}
              className={`flex min-h-11 items-center px-4 hover:bg-(--surface) ${l === lang ? 'text-(--accent)' : ''}`}
            >
              {LOCALE_NAMES[l]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        overHero ? 'bg-transparent text-creme' : 'bg-(--bg) text-(--fg) shadow-[0_1px_0_var(--rule)]'
      }`}
    >
      <nav aria-label={labels.navLabel} className="wrap flex h-[72px] items-center justify-between gap-6 lg:h-[88px]">
        <Link href={localize(lang, '/')} className="shrink-0 font-serif text-2xl leading-none tracking-wide lg:text-[1.75rem]" aria-label={labels.homeLabel}>
          Iris Munos
        </Link>

        <ul className="hidden items-center gap-6 2xl:gap-7 xl:flex">
          {NAV.map((item) => (
            <li key={item.key}>
              <Link
                href={localize(lang, item.path)}
                className="link-draw t-label inline-flex min-h-11 items-center"
                aria-current={isCurrent(item.path) ? 'page' : undefined}
              >
                {labels.nav[item.key]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Languages className="hidden md:flex" />
          <button
            ref={btnRef}
            type="button"
            className="t-label flex min-h-11 items-center gap-3 xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? labels.close : labels.menu}
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>

      <div id="menu-mobile" hidden={!open} className="fixed inset-0 top-[72px] overflow-y-auto bg-(--bg) text-(--fg) xl:hidden">
        <ul className="wrap flex flex-col gap-1 pt-8">
          {NAV.map((item) => (
            <li key={item.key} className="border-b border-(--rule)">
              <Link
                href={localize(lang, item.path)}
                className="flex min-h-16 items-center font-serif text-[2rem] leading-tight"
                aria-current={isCurrent(item.path) ? 'page' : undefined}
              >
                {labels.nav[item.key]}
              </Link>
            </li>
          ))}
        </ul>
        <div className="wrap pb-16 pt-8 md:hidden">
          <p className="t-label t-muted mb-2">{labels.language}</p>
          <ul className="flex flex-wrap gap-x-6">
            {LOCALES.map((l) => (
              <li key={l}>
                <Link
                  href={localize(l, path)}
                  hrefLang={HTML_LANG[l]}
                  lang={HTML_LANG[l]}
                  aria-current={l === lang ? 'true' : undefined}
                  className={`inline-flex min-h-11 items-center text-lg ${l === lang ? 'underline underline-offset-[6px]' : ''}`}
                >
                  {LOCALE_NAMES[l]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
