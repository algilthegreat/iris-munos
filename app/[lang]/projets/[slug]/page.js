import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import Photo from '@/components/Photo';
import Tag from '@/components/Tag';
import Button from '@/components/Button';
import YouTube from '@/components/YouTube';
import { PROJECTS, getProject, projectPath } from '@/data/projects';
import { videosFor } from '@/data/videos';
import { SOCIALS } from '@/lib/site';
import { pageMeta } from '@/lib/seo';
import { getDict, projectText, countryName } from '@/i18n';
import { LOCALES, localize } from '@/i18n/config';

const SECTION = { creation: ['creations', '/creations'], projet: ['projets', '/projets-culturels'], transmission: ['transmission', '/transmission'] };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => PROJECTS.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const t = projectText(lang, slug);
  return pageMeta({ lang, title: t.title, description: `${t.lede} ${t.discipline} · ${p.years}.`.replace(/\[À REMPLACER\]/g, '').trim(), path: projectPath(p) });
}

export default async function ProjectPage({ params }) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const d = getDict(lang);
  const u = d.ui.project;
  const t = projectText(lang, slug);
  const [navKey, sectionPath] = SECTION[p.kind];
  const siblings = PROJECTS.filter((x) => x.kind === p.kind);
  const next = siblings[(siblings.indexOf(p) + 1) % siblings.length];
  const [lead, ...more] = videosFor(slug);
  const v = d.ui.videos;
  const channel = SOCIALS.find((x) => x.label === 'YouTube').href;

  return (
    <PageShell theme="sombre">
      {/* 1. Title */}
      <section className="pb-14 pt-36 lg:pb-20 lg:pt-48" aria-labelledby="titre">
        <div className="wrap">
          <nav aria-label={u.breadcrumb} className="hero-in">
            <Link href={localize(lang, sectionPath)} className="t-label link-draw t-accent inline-flex min-h-11 items-center">
              ← {d.ui.nav[navKey]}
            </Link>
          </nav>
          <h1 id="titre" className="t-h1 hero-in mt-4 max-w-[20ch] lg:text-[5rem]" style={{ animationDelay: '0.12s' }}>
            {t.title}
          </h1>
          <ul className="hero-in mt-8 flex flex-wrap gap-2" style={{ animationDelay: '0.24s' }} aria-label={u.landmarks}>
            {p.countries.map((c) => (
              <li key={c}>
                <Tag>{countryName(lang, c)}</Tag>
              </li>
            ))}
            <li>
              <Tag>{t.discipline}</Tag>
            </li>
            <li>
              <Tag>{p.years}</Tag>
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Cover */}
      <div className="wrap">
        <Photo name={p.cover} lang={lang} priority sizes="(min-width: 1600px) 1440px, 100vw" ratio="16/9" />
      </div>

      {/* 3. Text */}
      <section className="section" aria-labelledby="propos">
        <div className="wrap grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="propos" className="sr-only">
              {u.about}
            </h2>
            <p className="t-lede">{t.lede}</p>
          </div>
          <div className="t-body col-span-12 lg:col-span-6 lg:col-start-7">
            {t.body.map((x) => (
              <p key={x}>{x}</p>
            ))}
            {t.partners?.length > 0 && (
              <>
                <h3 className="t-label t-accent mt-10">{u.partners}</h3>
                <ul className="t-muted mt-3 space-y-1">
                  {t.partners.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </>
            )}
            {p.youtube && !lead && (
              <div className="mt-10">
                <Button href={p.youtube} external variant="outline" newTabLabel={d.ui.newTab}>
                  {u.youtube}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3b. Videos (YouTube, loaded on click) */}
      {lead && (
        <section className="section pt-0" aria-labelledby="videos">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="videos" className="t-h2">
                {v.title}
              </h2>
              <a href={channel} target="_blank" rel="noopener" className="link-draw t-accent inline-flex min-h-11 items-center">
                {v.more} <span aria-hidden="true">&nbsp;↗</span>
                <span className="sr-only"> {d.ui.newTab}</span>
              </a>
            </div>
            <YouTube {...lead} labels={v} sizes="(min-width: 1600px) 1440px, 100vw" className="mt-10" />
            {more.length > 0 && (
              <ul className={`mt-6 grid gap-6 sm:grid-cols-2 ${more.length > 2 ? 'lg:grid-cols-4' : ''}`}>
                {more.map((x) => (
                  <li key={x.id}>
                    <YouTube {...x} labels={v} small sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* 4. Steps */}
      {p.steps && (
        <section className="section bg-brun" aria-labelledby="etapes">
          <div className="wrap grid-12 gap-y-10">
            <h2 id="etapes" className="t-h2 col-span-12 lg:col-span-4">
              {u.steps}
            </h2>
            <ol className="col-span-12 lg:col-span-7 lg:col-start-6">
              {p.steps.map((year, i) => (
                <li key={year} className="grid grid-cols-[5rem_1fr] gap-6 border-t border-(--rule) py-8 lg:grid-cols-[7rem_1fr]" data-reveal>
                  <span className="font-serif text-4xl leading-none text-ocre-clair">{year}</span>
                  <p>{t.steps?.[i]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 5. Gallery */}
      {p.gallery.length > 0 && (
        <section className="section" aria-label={u.photos}>
          <div className="wrap grid grid-cols-1 gap-6 md:grid-cols-2">
            {p.gallery.map((g) => (
              <Photo key={g} name={g} lang={lang} sizes="(min-width: 768px) 50vw, 100vw" ratio="4/5" zoom />
            ))}
          </div>
        </section>
      )}

      {/* 6. Next */}
      <section className="border-t border-(--rule)" aria-label={u.next}>
        <Link href={localize(lang, projectPath(next))} className="wrap group flex flex-wrap items-end justify-between gap-6 py-20 lg:py-28">
          <span>
            <span className="t-label t-muted block">{d.ui.next}</span>
            <span className="t-h1 mt-3 block transition-colors duration-300 group-hover:text-ocre-clair">{projectText(lang, next.slug).title}</span>
          </span>
          <span aria-hidden="true" className="font-serif text-5xl text-ocre-clair transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </Link>
      </section>
    </PageShell>
  );
}
