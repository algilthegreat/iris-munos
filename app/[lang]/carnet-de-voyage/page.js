import Link from 'next/link';
import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import Photo from '@/components/Photo';
import { ARTICLES } from '@/data/carnet';
import { pageMeta } from '@/lib/seo';
import { getDict, countryName } from '@/i18n';
import { localize } from '@/i18n/config';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const p = getDict(lang).pages.carnet;
  return pageMeta({ lang, title: p.metaTitle, description: p.metaDesc, path: '/carnet-de-voyage' });
}

export default async function Carnet({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  const p = d.pages.carnet;
  const text = (slug) => d.carnet[slug];
  const href = (a) => localize(lang, `/carnet-de-voyage/${a.slug}`);
  const [first, ...rest] = ARTICLES;

  return (
    <PageShell theme="creme">
      <PageHeader label={p.label} title={p.title} accent={p.accent} lede={p.lede} />

      <section aria-label={d.ui.carnet.lead} className="pb-24 lg:pb-40">
        <Link href={href(first)} className="card-link group wrap grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <Photo name={first.cover} lang={lang} priority sizes="(min-width: 1024px) 66vw, 100vw" ratio="3/2" zoom />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <p className="t-label t-accent">
              {countryName(lang, first.country)} · {first.date}
            </p>
            <h2 className="t-h1 mt-4 transition-colors group-hover:text-(--accent)">{text(first.slug).title}</h2>
            <p className="t-muted mt-4">{text(first.slug).excerpt}</p>
          </div>
        </Link>
      </section>

      <section className="section bg-sable" aria-labelledby="autres">
        <div className="wrap">
          <h2 id="autres" className="t-h2">
            {d.ui.carnet.others}
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {rest.map((a) => (
              <li key={a.slug}>
                <Link href={href(a)} className="card-link group block">
                  {a.cover ? (
                    <Photo name={a.cover} lang={lang} sizes="(min-width: 768px) 50vw, 100vw" ratio="3/2" zoom />
                  ) : (
                    <div className="flex aspect-[3/2] items-end bg-brun p-8 text-creme">
                      <span className="font-serif text-6xl leading-none text-ocre-clair lg:text-7xl">{countryName(lang, a.country)}</span>
                    </div>
                  )}
                  <p className="t-label t-accent mt-5">
                    {countryName(lang, a.country)} · {a.date}
                  </p>
                  <h3 className="t-h3 mt-2 transition-colors group-hover:text-(--accent)">{text(a.slug).title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
