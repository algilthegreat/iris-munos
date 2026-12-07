import PageShell from '@/components/PageShell';
import PageHeader from '@/components/PageHeader';
import ArchiveFilter from '@/components/ArchiveFilter';
import { ARCHIVES } from '@/data/archives';
import { projectPath, getProject } from '@/data/projects';
import { pageMeta } from '@/lib/seo';
import { getDict, countryName } from '@/i18n';
import { HTML_LANG, localize } from '@/i18n/config';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  return pageMeta({ lang, title: d.ui.nav.archives, description: d.pages.archives.metaDesc, path: '/archives' });
}

export default async function Archives({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  const p = d.pages.archives;
  const items = ARCHIVES.map((a) => ({
    id: a.id,
    year: a.year,
    country: countryName(lang, a.country),
    discipline: d.disciplines[a.discipline],
    title: d.archives[a.id],
    href: a.project ? localize(lang, projectPath(getProject(a.project))) : null,
  }));

  return (
    <PageShell theme="creme">
      <PageHeader label={p.label} title={p.title} accent={p.accent} lede={p.lede} />
      <section className="pb-24 lg:pb-40" aria-label={p.timeline}>
        <div className="wrap">
          <ArchiveFilter items={items} labels={d.ui.archive} locale={HTML_LANG[lang]} />
        </div>
      </section>
    </PageShell>
  );
}
