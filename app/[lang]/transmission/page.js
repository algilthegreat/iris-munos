import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import Photo from '@/components/Photo';
import ProjectCard from '@/components/ProjectCard';
import Button from '@/components/Button';
import { byKind } from '@/data/projects';
import { pageMeta } from '@/lib/seo';
import { getDict, projectText, countryName } from '@/i18n';
import { localize } from '@/i18n/config';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  return pageMeta({ lang, title: d.ui.nav.transmission, description: d.pages.transmission.metaDesc, path: '/transmission' });
}

export default async function Transmission({ params }) {
  const { lang } = await params;
  const p = getDict(lang).pages.transmission;
  const formation = projectText(lang, 'expression-artistique-en-classe-de-francais');
  const items = byKind('transmission');

  return (
    <PageShell theme="creme">
      <PageHeader label={p.label} title={p.title} accent={p.accent} lede={p.lede} />

      <div className="wrap">
        <Photo name="flickr-31691282512" lang={lang} priority sizes="(min-width: 1600px) 1440px, 100vw" ratio="21/9" />
      </div>

      <section className="section" aria-labelledby="formation">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="formation" className="t-h2">
              {formation.title}
            </h2>
            <p className="t-body t-muted mt-6">{p.formationIntro}</p>
            <p className="t-body mt-4">{p.formationConcert}</p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="t-label t-accent">{p.programmeTitle}</h3>
            <ol className="mt-4">
              {p.programme.map((x, i) => (
                <li key={x} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-(--rule) py-5 last:border-b">
                  <span className="t-accent-display font-serif text-2xl">0{i + 1}</span>
                  <span className="text-lg">{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-sable" aria-labelledby="ou">
        <div className="wrap">
          <h2 id="ou" className="t-h2 max-w-[22ch]">
            {p.whereTitle} <span className="t-accent italic">{p.whereAccent}</span>
          </h2>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 font-serif text-[2rem] leading-tight lg:text-5xl">
            {p.where.map((c) => (
              <li key={c}>{countryName(lang, c)}</li>
            ))}
          </ul>
          <p className="t-muted mt-10">{p.whereTodo}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="ateliers">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="ateliers" className="t-h2">
              {p.workshopsTitle}
            </h2>
            <p className="t-body t-muted mt-6">{p.workshopsText}</p>
            <Button href={localize(lang, '/presse-contact')} className="mt-10">
              {p.quote}
            </Button>
          </div>
          <ul className="col-span-12 grid gap-10 md:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {items.map((it) => (
              <li key={it.slug}>
                <ProjectCard project={it} lang={lang} sizes="(min-width: 768px) 30vw, 100vw" ratio="3/2" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
