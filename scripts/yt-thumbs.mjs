// npm run yt-thumbs
// Downloads the YouTube thumbnail of every video in data/videos.js and writes it as
// public/img/yt-<id>-{480,800,1280}.webp (same warm grade as the photos), so no request
// goes to YouTube until the visitor presses play.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { ALL_VIDEO_IDS } from '../data/videos.js';

const OUT = path.resolve('public/img');
const WIDTHS = [480, 800, 1280];

async function grab(id) {
  for (const name of ['maxresdefault', 'sddefault', 'hqdefault']) {
    const r = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`);
    if (r.ok) return Buffer.from(await r.arrayBuffer());
  }
  throw new Error(`no thumbnail for ${id}`);
}

for (const id of ALL_VIDEO_IDS) {
  if (WIDTHS.every((w) => fs.existsSync(path.join(OUT, `yt-${id}-${w}.webp`)))) continue;
  const buf = await grab(id);
  for (const w of WIDTHS) {
    await sharp(await sharp(buf).trim({ background: '#000000', threshold: 28 }).toBuffer()) // drop black bars
      .resize({ width: w, height: Math.round((w * 9) / 16), fit: 'cover' }) // crop letterbox bars
      .modulate({ saturation: 0.9 })
      .linear([0.97, 0.955, 0.92], [8, 5, 2])
      .webp({ quality: 80 })
      .toFile(path.join(OUT, `yt-${id}-${w}.webp`));
  }
  console.log('ok', id);
}
console.log(`${ALL_VIDEO_IDS.length} videos`);
