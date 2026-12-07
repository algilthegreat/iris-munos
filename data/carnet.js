// Carnet de voyage: neutral facts. Texts: data/i18n/<lang>.js `carnet[slug]`.
export const ARTICLES = [
  { slug: 'birmanie', country: 'MM', date: '2025', cover: 'dsc9088', photos: ['dsc8813', 'dsc9606', 'dsc9380', 'dsc9143'] },
  {
    slug: 'guyane',
    country: 'GF',
    date: '[À REMPLACER]',
    cover: 'flickr-31722408971',
    photos: ['flickr-30998312184', 'flickr-31722466721', 'flickr-31722468581', 'flickr-31308914011'],
  },
  { slug: 'senegal', country: 'SN', date: '2021', cover: 'img-2543', photos: [] },
  { slug: 'ouzbekistan', country: 'UZ', date: '2024', cover: null, photos: [] },
  { slug: 'laos', country: 'LA', date: '[À REMPLACER]', cover: null, photos: [] },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
