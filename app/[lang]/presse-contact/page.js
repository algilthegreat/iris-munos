import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import Photo from '@/components/Photo';
import ContactForm from '@/components/ContactForm';
import { CONTACT_EMAIL, SOCIALS } from '@/lib/site';
import { pageMeta } from '@/lib/seo';
import { getDict } from '@/i18n';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const p = getDict(lang).pages.contact;
  return pageMeta({ lang, title: p.metaTitle, description: p.metaDesc, path: '/presse-contact' });
}

export default async function PresseContact({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  const p = d.pages.contact;

  return (
    <PageShell theme="creme">
      <PageHeader label={p.label} title={p.title} accent={p.accent} />

      <section className="pb-24 lg:pb-40" aria-labelledby="contact">
        <div className="wrap grid-12 items-start gap-y-16">
          <div className="col-span-12 lg:col-span-6">
            <h2 id="contact" className="t-label t-accent">
              {p.contact}
            </h2>
            <a href={`mailto:${CONTACT_EMAIL}`} className="link mt-6 inline-block break-all font-serif text-[2rem] leading-tight lg:text-5xl">
              {CONTACT_EMAIL}
            </a>
            <p className="t-body t-muted mt-8">{p.intro}</p>
            <h3 className="t-label t-accent mt-12">{p.elsewhere}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-8">
              {SOCIALS.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener" className="link-draw inline-flex min-h-11 items-center text-lg">
                    {s.label}
                    <span className="sr-only"> {d.ui.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h2 className="t-label t-accent mb-6">{d.ui.form.title}</h2>
            <ContactForm t={d.ui.form} lang={lang} />
          </div>
        </div>
      </section>

      <section className="section bg-sable" aria-labelledby="presse">
        <div className="wrap grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="presse" className="t-h2">
              {p.pressTitle}
            </h2>
            <p className="t-muted mt-4">{p.pressText}</p>
            <p className="t-muted mt-2">{p.pressTodo}</p>
            <Photo name="lic-51371054266" lang={lang} sizes="(min-width: 1024px) 30vw, 100vw" ratio="4/5" className="mt-10 max-w-sm" />
          </div>
          <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
            {p.pressItems.map((a, i) => (
              <li key={i} className="border-t border-(--rule) py-6 last:border-b">
                <p className="t-label t-muted">
                  {a.media} · {a.date}
                </p>
                <p className="t-h3 mt-2">{a.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
