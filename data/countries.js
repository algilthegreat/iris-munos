// Countries on the interactive map. Names: data/i18n/<lang>.js `countries[code]`.
// lon/lat = a point inside the country. projects: slugs from data/projects.js; article: slug from data/carnet.js.
export const COUNTRIES = [
  { code: 'FR', lon: 2.6, lat: 46.6, projects: ['constellation-francophone', 'et-si-brel-etait-une-femme'] },
  { code: 'PL', lon: 16.9, lat: 52.4, projects: ['les-nuits-de-pologne', 'residence-auteurs-compositeurs', 'et-si-brel-etait-une-femme'] },
  { code: 'BE', lon: 4.4, lat: 50.6, projects: ['et-si-brel-etait-une-femme'] },
  { code: 'DE', lon: 13.0, lat: 52.4, projects: ['constellation-francophone'] },
  { code: 'HR', lon: 16.0, lat: 45.3, projects: ['expression-artistique-en-classe-de-francais'] },
  { code: 'RO', lon: 25.0, lat: 45.9, projects: ['expression-artistique-en-classe-de-francais'] },
  { code: 'SN', lon: -16.5, lat: 14.5, projects: ['et-si-brel-etait-une-femme', 'pourquoi-les-hommes-racontent-ils-des-histoires'], article: 'senegal' },
  { code: 'BF', lon: -1.5, lat: 12.3, projects: ['et-si-brel-etait-une-femme'] },
  { code: 'KE', lon: 37.9, lat: -0.5, projects: ['expression-artistique-en-classe-de-francais'] },
  { code: 'UZ', lon: 64.5, lat: 41.4, projects: ['expression-artistique-en-classe-de-francais'], article: 'ouzbekistan' },
  { code: 'IN', lon: 77.2, lat: 28.6, projects: ['expression-artistique-en-classe-de-francais'] },
  { code: 'MM', lon: 96.1, lat: 19.8, projects: ['jojo-birmanie'], article: 'birmanie' },
  { code: 'LA', lon: 102.6, lat: 19.9, projects: [], article: 'laos' },
  { code: 'GF', lon: -53.1, lat: 3.9, projects: ['ateliers-camopi'], article: 'guyane' },
];
