import Link from 'next/link';
import Photo from './Photo';
import { projectPath } from '@/data/projects';
import { projectText, countryName } from '@/i18n';
import { localize } from '@/i18n/config';

// Linked project card: photo, meta line (pays · discipline · année), title.
export default function ProjectCard({ project, lang = 'fr', sizes = '(min-width: 1024px) 33vw, 100vw', ratio = '4/5', headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  const t = projectText(lang, project.slug);
  const meta = [project.countries.slice(0, 2).map((c) => countryName(lang, c)).join(', '), t.discipline, project.years].filter(Boolean).join(' · ');
  return (
    <Link href={localize(lang, projectPath(project))} className="card-link group block">
      <Photo name={project.cover} lang={lang} sizes={sizes} ratio={ratio} zoom />
      <p className="t-label t-muted mt-5">{meta}</p>
      <H className="t-h3 mt-2 transition-colors duration-300 group-hover:text-(--accent)">{t.title}</H>
    </Link>
  );
}
