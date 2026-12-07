// npm run video
// Cuts and compresses the videos from media-source/ with ffmpeg (must be on PATH):
// - hero: muted loop, H.264, 1280 and 854 wide, + WebP posters
// - performance excerpt with sound for the Créations page, + WebP poster
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const OUT = path.join(ROOT, 'public', 'video');
fs.mkdirSync(OUT, { recursive: true });

// Source: "Iris Munos & Inappropriate Thoughts - Jojo de J. Brel"
// https://www.youtube.com/watch?v=uWqBXpy06X4 (chaîne d'Iris Munos)
const SRC = path.join(ROOT, 'media-source', 'jojo-brel.mp4');

const JOBS = [
  { name: 'hero-1280', start: 184, dur: 12, width: 1280, crf: 27, audio: false },
  { name: 'hero-854', start: 184, dur: 12, width: 854, crf: 28, audio: false },
  { name: 'jojo-extrait', start: 170, dur: 90, width: 1280, crf: 26, audio: true },
];
const POSTERS = [
  { name: 'hero-poster', at: 190.5 },
  { name: 'jojo-poster', at: 193 },
];

function ff(args) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
}

for (const j of JOBS) {
  const out = path.join(OUT, `${j.name}.mp4`);
  ff([
    '-ss', String(j.start), '-t', String(j.dur), '-i', SRC,
    '-vf', `scale=${j.width}:-2,fps=24`,
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', String(j.crf), '-pix_fmt', 'yuv420p',
    ...(j.audio ? ['-c:a', 'aac', '-b:a', '112k', '-ac', '2'] : ['-an']),
    '-movflags', '+faststart', out,
  ]);
  console.log(`${j.name}.mp4  ${(fs.statSync(out).size / 1e6).toFixed(1)} MB`);
}

for (const p of POSTERS) {
  const tmp = path.join(OUT, `${p.name}.tmp.png`);
  ff(['-ss', String(p.at), '-i', SRC, '-frames:v', '1', tmp]);
  for (const w of [854, 1920]) {
    await sharp(tmp).resize({ width: w }).webp({ quality: 78 }).toFile(path.join(OUT, `${p.name}-${w}.webp`));
  }
  fs.unlinkSync(tmp);
  console.log(`${p.name}-{854,1920}.webp`);
}
