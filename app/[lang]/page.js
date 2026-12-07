import Link from 'next/link';
import PageShell from '@/components/PageShell';
import Video from '@/components/Video';
import Photo from '@/components/Photo';
import ProjectCard from '@/components/ProjectCard';
import WorldMap from '@/components/WorldMap';
import Button from '@/components/Button';
import { byKind, PROJECTS, projectPath } from '@/data/projects';
import { ARCHIVES } from '@/data/archives';
import { COUNTRIES } from '@/data/countries';
import { pageMeta } from '@/lib/seo';
import { getDict, fmt, plural, projectText, countryName } from '@/i18n';
import Partners from '@/components/Partners';
import { localize } from '@/i18n/config';
import { asset } from '@/lib/site';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMeta({ lang, path: '/', description: getDict(lang).pages.home.metaDesc });
}

// Map data, translated on the server (the client component receives plain data)
function mapPoints(lang) {
  const d = getDict(lang);
  return COUNTRIES.map((c) => {
    const projects = c.projects
      .map((s) => PROJECTS.find((p) => p.slug === s))
      .filter(Boolean)
      .map((p) => {
        const t = projectText(lang, p.slug);
        return { title: t.title, meta: `${t.discipline} · ${p.years}`, href: localize(lang, projectPath(p)) };
      });
    return {
      code: c.code,
      name: countryName(lang, c.code),
      lon: c.lon,
      lat: c.lat,
      label: plural(d.ui.map, 'count', projects.length),
      projects,
      article: c.article ? { href: localize(lang, `/carnet-de-voyage/${c.article}`), label: `${d.ui.map.readCarnet} ${countryName(lang, c.code)}` } : null,
    };
  });
}

export default async function Home({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  const h = d.pages.home;
  const creations = byKind('creation').slice(0, 3);
  const years = ARCHIVES.map((a) => a.year);

  return (
    <PageShell theme="sombre">
      {/* 1. Hero: one large looping video, muted */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-noir text-creme" aria-labelledby="hero-title">
        <Video
          loop
          priority
          label={h.heroVideo}
          labels={d.ui.video}
          className="absolute inset-0"
          poster={{ small: asset('/video/hero-poster-854.webp'), large: asset('/video/hero-poster-1920.webp') }}
          sources={[{ src: asset('/video/hero-854.mp4'), media: '(max-width: 767px)' }, { src: asset('/video/hero-1280.mp4') }]}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/25 to-noir/40" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-noir/60 via-noir/20 to-transparent" />

        <div className="wrap relative flex h-full flex-col justify-end pb-24 lg:pb-28">
          <p className="t-label hero-in text-ocre-clair" style={{ animationDelay: '0.1s' }}>
            {h.heroLabel}
          </p>
          <h1 id="hero-title" className="t-display hero-in mt-5 max-w-[14ch]" style={{ animationDelay: '0.25s' }}>
            {h.heroTitle} <em className="text-ocre-clair">{h.heroAccent}</em>
          </h1>
          <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: '0.45s' }}>
            <Button href={localize(lang, '/creations')}>{h.heroCta}</Button>
            <p className="max-w-[34ch] text-[0.95rem] leading-relaxed text-creme/85">{h.heroText}</p>
          </div>
        </div>
      </section>

      {/* 2. Who: one sentence, one portrait */}
      <section className="section" aria-labelledby="intro-title">
        <div className="wrap grid-12 items-center gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h2 id="intro-title" className="t-label t-accent" data-reveal>
              Iris Munos
            </h2>
            <p className="t-h1 mt-6" data-reveal>
              {h.introTitle} <span className="italic text-ocre-clair">{h.introAccent}</span>
            </p>
            <p className="t-body t-muted mt-8" data-reveal>
              {h.introText}
            </p>
            <Link href={localize(lang, '/a-propos')} className="link mt-8 inline-block" data-reveal>
              {h.introLink}
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Photo name="dsc9960" lang={lang} sizes="(min-width: 1024px) 40vw, 100vw" ratio="4/5" position="50% 30%" parallax />
          </div>
        </div>
      </section>

      {/* 3. Three creations */}
      <section className="section pt-0 lg:pt-0" aria-labelledby="creations-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-(--rule) pt-10">
            <h2 id="creations-title" className="t-h2" data-reveal>
              {h.creationsTitle}
            </h2>
            <Link href={localize(lang, '/creations')} className="link">
              {h.allCreations}
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
            {creations.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} lang={lang} sizes="(min-width: 768px) 33vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Map */}
      <section className="section bg-brun" aria-labelledby="map-title">
        <div className="wrap">
          <div className="grid-12 gap-y-6">
            <h2 id="map-title" className="t-h2 col-span-12 lg:col-span-6" data-reveal>
              {h.mapTitle} <span className="italic text-ocre-clair">{h.mapAccent}</span>
            </h2>
            <p className="t-muted col-span-12 self-end lg:col-span-5 lg:col-start-8">{h.mapText}</p>
          </div>
          <div className="mt-14">
            <WorldMap points={mapPoints(lang)} labels={{ listLabel: d.ui.map.listLabel, hint: d.ui.map.hint }} />
          </div>
        </div>
      </section>

      {/* 5. Archives teaser */}
      <section className="section" aria-labelledby="archives-title">
        <div className="wrap grid-12 items-end gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <Photo name="img-6997" lang={lang} sizes="(min-width: 1024px) 58vw, 100vw" ratio="3/2" parallax />
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="font-serif text-6xl leading-none text-ocre-clair lg:text-7xl" aria-hidden="true">
              {Math.min(...years)}
              <br />
              <span className="italic">— {Math.max(...years)}</span>
            </p>
            <h2 id="archives-title" className="t-h2 mt-8">
              {h.archivesTitle}
            </h2>
            <p className="t-body t-muted mt-4">{fmt(h.archivesText, { n: ARCHIVES.length })}</p>
            <Button href={localize(lang, '/archives')} variant="outline" className="mt-8">
              {h.archivesCta}
            </Button>
          </div>
        </div>
      </section>
      <Partners labels={d.ui.partnersBand} />
    </PageShell>
  );
}
