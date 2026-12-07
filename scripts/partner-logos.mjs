// npm run partner-logos
// media-source/partners/<file> -> public/img/partners/<slug>.webp
// Each logo is flattened on white and centred in a 320x200 tile (2x the displayed size),
// so every logo has the same footprint in the marquee.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { PARTNERS } from '../data/partners.js';

const SRC = path.resolve('media-source/partners');
const OUT = path.resolve('public/img/partners');
fs.mkdirSync(OUT, { recursive: true });

for (const p of PARTNERS) {
  const src = path.join(SRC, p.file);
  if (!fs.existsSync(src)) { console.warn('missing', p.file); continue; }
  const logo = await sharp(src)
    .flatten({ background: '#ffffff' })
    .trim({ background: '#ffffff', threshold: 12 })
    .resize(304, 184, { fit: 'inside', withoutEnlargement: false }) // fills the tile: on a white ground the margin is invisible
    .toBuffer();
  await sharp({ create: { width: 320, height: 200, channels: 3, background: '#ffffff' } })
    .composite([{ input: logo, gravity: 'center' }])
    .webp({ quality: 86 })
    .toFile(path.join(OUT, `${p.slug}.webp`));
}
console.log(`${PARTNERS.length} logos -> public/img/partners`);
