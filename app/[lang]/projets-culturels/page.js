import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { byKind, projectPath } from '@/data/projects';
import { localize } from '@/i18n/config';
import { pageMeta } from '@/lib/seo';
import Partners from '@/components/Partners';
import { getDict, fmt, projectText } from '@/i18n';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  return pageMeta({ lang, title: d.ui.nav.projets, description: d.pages.projets.metaDesc, path: '/projets-culturels' });
}

export default async function ProjetsCulturels({ params }) {
  const { lang } = await params;
  const p = getDict(lang).pages.projets;
  const items = byKind('projet');

  return (
    <PageShell theme="sombre">
      <PageHeader label={p.label} title={p.title} accent={p.accent} lede={p.lede} />

      <div className="wrap">
        <Photo name="iris-32" lang={lang} priority sizes="(min-width: 1600px) 1440px, 100vw" ratio="21/9" position="50% 35%" parallax />
      </div>

      <section className="section" aria-labelledby="production">
        <div className="wrap">
          <h2 id="production" className="t-h2">
            {p.rolesTitle} <span className="italic text-ocre-clair">{p.rolesAccent}</span>
          </h2>
          <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {p.roles.map((r) => (
              <li key={r.title} className="border-t border-(--rule) pt-6" data-reveal>
                <h3 className="t-h3">{r.title}</h3>
                <p className="t-muted mt-3">{r.text}</p>
                <ul className="mt-3">
                  {r.links.map((slug) => (
                    <li key={slug}>
                      <Link href={localize(lang, projectPath({ slug }))} className="link-draw t-accent inline-flex min-h-11 items-center">
                        {projectText(lang, slug).title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          {p.rolesTodo && <p className="t-muted mt-10">{p.rolesTodo}</p>}
        </div>
      </section>

      <section className="section" aria-labelledby="liste">
        <div className="wrap">
          <h2 id="liste" className="t-h2">
            {fmt(p.listTitle, { n: items.length })} <span className="italic text-ocre-clair">{p.listAccent}</span>
          </h2>
          <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <li key={it.slug}>
                <ProjectCard project={it} lang={lang} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-brun" aria-labelledby="methode">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="methode" className="t-h2 col-span-12 lg:col-span-5">
            {p.methodTitle}
          </h2>
          <ol className="col-span-12 space-y-8 lg:col-span-6 lg:col-start-7">
            {p.method.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-(--rule) pt-6" data-reveal>
                <span className="font-serif text-3xl leading-none text-ocre-clair">0{i + 1}</span>
                <span>
                  <span className="t-h3 block">{title}</span>
                  <span className="t-muted mt-2 block">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Partners labels={getDict(lang).ui.partnersBand} />
    </PageShell>
  );
}
