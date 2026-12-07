// Projects: language-neutral facts. Texts live in data/i18n/<lang>.js under `projects[slug]`.
// Facts come from liriscreation.com (checked 2026-12-07); unknowns are '[À REMPLACER]'.
// kind: 'creation' (Créations) | 'projet' (Projets culturels) | 'transmission' (Transmission)

export const PROJECTS = [
  {
    slug: 'et-si-brel-etait-une-femme',
    kind: 'creation',
    countries: ['PL', 'SN', 'BF', 'BE', 'FR'],
    years: '2016 – 2024',
    steps: [2016, 2021, 2023, 2024],
    cover: 'dsc-4139',
    gallery: ['dsc-4179', 'dsc-4185', 'img-2543', 'dsc-4265'],
    youtube: 'https://www.youtube.com/@irismunos2907',
  },
  {
    slug: 'jojo-birmanie',
    kind: 'creation',
    countries: ['MM'],
    years: '2025',
    cover: 'dsc8753',
    gallery: ['dsc8734', 'dsc8976', 'dsc9088', 'dsc8813'],
    youtube: 'https://www.youtube.com/watch?v=uWqBXpy06X4',
  },
  {
    slug: 'gainsbourg-ou-gainsbarre',
    kind: 'creation',
    countries: ['FR', 'PL'],
    years: '[À REMPLACER]',
    cover: 'lic-51463003033',
    gallery: ['lic-51463003408', 'lic-51634071942'],
  },
  {
    slug: 'pourquoi-les-hommes-racontent-ils-des-histoires',
    kind: 'creation',
    countries: ['SN', 'PL'],
    years: '[À REMPLACER]',
    cover: 'img-6997',
    gallery: [],
  },
  { slug: 'les-nuits-de-pologne', kind: 'projet', countries: ['PL'], years: '2021 – 2026', cover: 'dsc-4120', gallery: ['iris-32', 'dsc-4438'] },
  { slug: 'les-nuits-du-monde', kind: 'projet', countries: ['PL', 'FR'], years: '[À REMPLACER]', cover: 'iris-32', gallery: [] },
  { slug: 'constellation-francophone', kind: 'projet', countries: ['FR', 'DE'], years: '2025 – 2028', cover: 'img-9275', gallery: [] },
  { slug: 'residence-auteurs-compositeurs', kind: 'projet', countries: ['PL'], years: '2022', cover: 'lic-51443655470', gallery: [] },
  { slug: 'les-nuits-a-textes', kind: 'projet', countries: ['PL', 'FR'], years: '2022', cover: 'lic-51386883883', gallery: [] },
  {
    slug: 'expression-artistique-en-classe-de-francais',
    kind: 'transmission',
    countries: ['KE', 'HR', 'RO', 'PL', 'UZ', 'IN'],
    years: '2024 – 2025',
    cover: 'lic-51463003408',
    gallery: [],
  },
  {
    slug: 'ateliers-camopi',
    kind: 'transmission',
    countries: ['GF'],
    years: '[À REMPLACER]',
    cover: 'flickr-31691282512',
    gallery: ['flickr-31801092396', 'flickr-31465974030', 'flickr-31722408971'],
  },
];

export const byKind = (kind) => PROJECTS.filter((p) => p.kind === kind);
export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);
export const projectPath = (p) => `/projets/${p.slug}`;
