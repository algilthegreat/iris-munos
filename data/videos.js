// Videos from Iris Munos' YouTube channel (https://www.youtube.com/@irismunos2907),
// listed 2026-12-07. Titles are the channel's own (song and show titles stay in French).
// The first video of each project is shown large. Thumbnails: `npm run yt-thumbs`.
export const VIDEOS = {
  'et-si-brel-etait-une-femme': [
    { id: 'uU4v8lmFcRA', title: 'La chanson de Jacky (J. Brel) · Orchestre National du Sénégal', duration: '4:39' },
    { id: 'm2XuuMTvCpo', title: 'Teaser 1 · Orchestre national du Sénégal', duration: '2:28' },
    { id: 'v-0h6aIkL00', title: 'Teaser 2 · Orchestre national du Sénégal', duration: '2:23' },
    { id: '-PVD7WuNn-Q', title: 'Teaser 3 · Orchestre national du Sénégal', duration: '2:06' },
    { id: 'LMNrcOn3xbU', title: 'Les artistes · Orchestre national du Sénégal', duration: '2:10' },
  ],
  'jojo-birmanie': [
    { id: 'uWqBXpy06X4', title: 'Jojo (J. Brel) · Iris Munos & Inappropriate Thoughts', duration: '5:18' },
    { id: 'Z7k1_fFLMjA', title: 'Vesoul (J. Brel) · Iris Munos & Myanmar Contemporary Ensemble', duration: '5:50' },
  ],
  'gainsbourg-ou-gainsbarre': [
    { id: 'yh6xddI4QZs', title: 'Sorry Angel (S. Gainsbourg) · Livestream 14.03.21', duration: '3:13' },
    { id: 'n-l09V9kyLA', title: 'Aux enfants de la chance (S. Gainsbourg)', duration: '3:26' },
    { id: 'jSTmXyYwVbQ', title: 'La javanaise (S. Gainsbourg) · Livestream 02.01.2021', duration: '2:21' },
    { id: 'bKruXv9Dbzo', title: 'Aux enfants de la chance · Livestream 14.03.21', duration: '3:31' },
  ],
};

// A selection shown on the Créations page.
export const FEATURED_VIDEOS = [
  { project: 'et-si-brel-etait-une-femme', ...VIDEOS['et-si-brel-etait-une-femme'][0] },
  { project: 'jojo-birmanie', ...VIDEOS['jojo-birmanie'][1] },
  { project: 'gainsbourg-ou-gainsbarre', ...VIDEOS['gainsbourg-ou-gainsbarre'][0] },
];

export const ALL_VIDEO_IDS = Object.values(VIDEOS).flat().map((v) => v.id);
export const videosFor = (slug) => VIDEOS[slug] || [];
