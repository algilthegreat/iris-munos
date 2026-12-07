import Link from 'next/link';
import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import Video from '@/components/Video';
import Photo from '@/components/Photo';
import YouTube from '@/components/YouTube';
import { FEATURED_VIDEOS } from '@/data/videos';
import { byKind, projectPath } from '@/data/projects';
import { pageMeta } from '@/lib/seo';
import { getDict, projectText, countryName } from '@/i18n';
import { localize } from '@/i18n/config';
import { asset } from '@/lib/site';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  return pageMeta({ lang, title: d.ui.nav.creations, description: d.pages.creations.metaDesc, path: '/creations' });
}

export default async function Creations({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  const p = d.pages.creations;
  const items = byKind('creation');

  return (
    <PageShell theme="sombre">
      <PageHeader label={p.label} title={p.title} accent={p.accent} lede={p.lede} />

      {/* The one large video of the page: sound on demand */}
      <section aria-labelledby="video-titre">
        <div className="wrap">
          <h2 id="video-titre" className="t-label t-muted mb-5">
            {p.videoCaption}
          </h2>
          <Video
            priority
            label={p.videoLabel}
            labels={d.ui.video}
            className="aspect-video w-full bg-noir"
            poster={{ small: asset('/video/jojo-poster-854.webp'), large: asset('/video/jojo-poster-1920.webp') }}
            sources={[{ src: asset('/video/jojo-extrait.mp4') }]}
            /* [À REMPLACER] sous-titres : remplir public/video/jojo-extrait.vtt puis ajouter
               captions={{ src: asset('/video/jojo-extrait.vtt'), label: 'Français' }} */
          />
        </div>
      </section>

      {/* One creation per screen: alternating rows */}
      <section className="section" aria-label={p.list}>
        <ol className="wrap space-y-28 lg:space-y-40">
          {items.map((it, i) => {
            const t = projectText(lang, it.slug);
            return (
              <li key={it.slug}>
                <Link href={localize(lang, projectPath(it))} className="card-link group grid-12 items-center gap-y-8">
                  <div className={`col-span-12 lg:col-span-7 ${i % 2 ? 'lg:order-2 lg:col-start-6' : ''}`}>
                    <Photo name={it.cover} lang={lang} sizes="(min-width: 1024px) 58vw, 100vw" ratio="3/2" zoom />
                  </div>
                  <div className={`col-span-12 lg:col-span-4 ${i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
                    <p className="t-label t-muted">
                      {it.countries.map((c) => countryName(lang, c)).join(', ')} · {it.years}
                    </p>
                    <h2 className="t-h1 mt-4 transition-colors duration-300 group-hover:text-ocre-clair">{t.title}</h2>
                    <p className="t-lede mt-6">{t.lede}</p>
                    <span className="link mt-8 inline-block">{d.ui.discover}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
      {/* A few more performances, from the YouTube channel */}
      <section className="section bg-brun" aria-labelledby="videos">
        <div className="wrap">
          <h2 id="videos" className="t-h2">
            {d.ui.videos.title}
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {FEATURED_VIDEOS.map((x) => (
              <li key={x.id}>
                <YouTube {...x} labels={d.ui.videos} small sizes="(min-width: 768px) 33vw, 100vw" />
                <Link href={localize(lang, `/projets/${x.project}`)} className="link-draw t-muted mt-4 inline-flex min-h-11 items-center">
                  {projectText(lang, x.project).title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
