import PageShell from '@/components/PageShell';
import Photo from '@/components/Photo';
import Button from '@/components/Button';
import { pageMeta } from '@/lib/seo';
import { getDict } from '@/i18n';
import { localize } from '@/i18n/config';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const p = getDict(lang).pages.about;
  return pageMeta({ lang, title: p.metaTitle, description: p.metaDesc, path: '/a-propos' });
}

// Facts from liriscreation.com (pages Qui sommes-nous, Formation, Constellation francophone).
export default async function APropos({ params }) {
  const { lang } = await params;
  const p = getDict(lang).pages.about;

  return (
    <PageShell theme="creme">
      {/* 1. Title + portrait */}
      <section className="pt-32 lg:pt-44" aria-labelledby="titre">
        <div className="wrap grid-12 items-end gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <p className="t-label t-accent hero-in">{p.label}</p>
            <h1 id="titre" className="t-display hero-in mt-6" style={{ animationDelay: '0.15s' }}>
              Iris <em className="t-accent-display">Munos</em>
            </h1>
            <p className="t-lede hero-in mt-8 max-w-[28ch]" style={{ animationDelay: '0.3s' }}>
              {p.lede}
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Photo name="dsc9964" lang={lang} sizes="(min-width: 1024px) 40vw, 100vw" ratio="4/5" priority position="50% 35%" />
          </div>
        </div>
      </section>

      {/* 2. Bio */}
      <section className="section" aria-labelledby="parcours">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="parcours" className="t-h2 col-span-12 lg:col-span-4" data-reveal>
            {p.bioTitle}
          </h2>
          <div className="t-body col-span-12 lg:col-span-7 lg:col-start-6" data-reveal>
            {/* bio strings contain only <em> markup, written by us in data/i18n */}
            {p.bio.map((html) => (
              <p key={html} dangerouslySetInnerHTML={{ __html: html }} />
            ))}
            <p className="t-muted">{p.bioTodo}</p>
          </div>
        </div>
      </section>

      {/* 3. Two photos */}
      <section aria-label={p.photos} className="pb-24 lg:pb-40">
        <div className="wrap grid-12 gap-y-6">
          <div className="col-span-12 md:col-span-7">
            <Photo name="dsc9606" lang={lang} sizes="(min-width: 768px) 58vw, 100vw" ratio="3/2" parallax />
          </div>
          <div className="col-span-12 md:col-span-5">
            <Photo name="dsc9371" lang={lang} sizes="(min-width: 768px) 42vw, 100vw" ratio="4/5" position="60% 50%" className="md:mt-32" />
          </div>
        </div>
      </section>

      {/* 4. Convictions */}
      <section className="section bg-sable" aria-labelledby="convictions">
        <div className="wrap">
          <h2 id="convictions" className="t-h2 max-w-[18ch]" data-reveal>
            {p.convTitle} <span className="t-accent italic">{p.convAccent}</span>
          </h2>
          <ol className="mt-16 grid gap-12 md:grid-cols-3">
            {p.convictions.map((c, i) => (
              <li key={c.title} className="border-t border-ocre pt-6" data-reveal>
                <p className="t-accent-display font-serif text-5xl leading-none" aria-hidden="true">
                  0{i + 1}
                </p>
                <h3 className="t-h3 mt-6">{c.title}</h3>
                <p className="mt-3 max-w-[40ch]">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Prizes */}
      <section className="section" aria-labelledby="distinctions">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="distinctions" className="t-h2 col-span-12 lg:col-span-4">
            {p.prizesTitle}
          </h2>
          <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
            {p.prizes.map((x) => (
              <li key={x.name} className="border-t border-(--rule) py-6 last:border-b">
                <p className="t-h3">{x.name}</p>
                <p className="t-muted mt-1">{x.by}</p>
              </li>
            ))}
          </ul>
          <div className="col-span-12 flex flex-wrap gap-4 lg:col-span-7 lg:col-start-6">
            <Button href={localize(lang, '/creations')}>{p.ctaCreations}</Button>
            <Button href={localize(lang, '/presse-contact')} variant="outline">
              {p.ctaContact}
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
