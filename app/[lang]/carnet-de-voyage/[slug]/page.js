import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import Photo from '@/components/Photo';
import { ARTICLES, getArticle } from '@/data/carnet';
import { COUNTRIES } from '@/data/countries';
import { PROJECTS, projectPath } from '@/data/projects';
import { pageMeta } from '@/lib/seo';
import { getDict, projectText, countryName } from '@/i18n';
import { LOCALES, localize } from '@/i18n/config';

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => ARTICLES.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const d = getDict(lang);
  return pageMeta({ lang, title: `${countryName(lang, a.country)} · ${d.pages.carnet.metaTitle}`, path: `/carnet-de-voyage/${a.slug}` });
}

export default async function Article({ params }) {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const d = getDict(lang);
  const t = d.carnet[slug];
  const country = COUNTRIES.find((c) => c.article === a.slug);
  const related = (country?.projects || []).map((s) => PROJECTS.find((p) => p.slug === s)).filter(Boolean);

  return (
    <PageShell theme="creme">
      <article>
        <header className="pb-14 pt-36 lg:pb-20 lg:pt-48">
          <div className="wrap">
            <Link href={localize(lang, '/carnet-de-voyage')} className="t-label link-draw t-accent hero-in inline-flex min-h-11 items-center">
              ← {d.ui.carnet.back}
            </Link>
            <p className="t-label t-muted hero-in mt-6">
              {countryName(lang, a.country)} · {a.date}
            </p>
            <h1 className="t-display hero-in mt-4 max-w-[16ch]" style={{ animationDelay: '0.12s' }}>
              {t.title}
            </h1>
          </div>
        </header>

        {a.cover && (
          <div className="wrap">
            <Photo name={a.cover} lang={lang} priority sizes="(min-width: 1600px) 1440px, 100vw" ratio="16/9" />
          </div>
        )}

        <div className="section wrap grid-12">
          <div className="t-body col-span-12 lg:col-span-7 lg:col-start-4">
            <p className="t-lede">{t.excerpt}</p>
            <div className="mt-10">
              {t.body.map((x) => (
                <p key={x}>{x}</p>
              ))}
            </div>
          </div>
        </div>

        {a.photos.length > 0 && (
          <section aria-label={d.ui.project.photos} className="pb-24 lg:pb-40">
            <div className="wrap grid grid-cols-1 gap-6 md:grid-cols-2">
              {a.photos.map((n) => (
                <Photo key={n} name={n} lang={lang} sizes="(min-width: 768px) 50vw, 100vw" ratio="4/3" />
              ))}
            </div>
          </section>
        )}
      </article>

      {related.length > 0 && (
        <section className="section bg-sable" aria-labelledby="lies">
          <div className="wrap">
            <h2 id="lies" className="t-h2">
              {d.ui.carnet.createdThere}
            </h2>
            <ul className="mt-8">
              {related.map((p) => (
                <li key={p.slug} className="border-t border-(--rule) last:border-b">
                  <Link href={localize(lang, projectPath(p))} className="group flex min-h-20 items-center justify-between gap-6 py-6">
                    <span className="t-h3 transition-colors group-hover:text-(--accent)">{projectText(lang, p.slug).title}</span>
                    <span aria-hidden="true" className="t-accent text-2xl transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </PageShell>
  );
}
