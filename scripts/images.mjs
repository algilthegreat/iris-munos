// npm run images
// Converts every photo in Photos/ and photos-source/ (top level) to graded WebP
// at 480/800/1280/1920 px (never upscaled), writes public/img/* and data/images.json.
// Also builds the Open Graph image (1200x630) from the photo named in OG_SOURCE.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SOURCES = ['Photos', 'photos-source'];
const OUT_DIR = path.join(ROOT, 'public', 'img');
const MANIFEST = path.join(ROOT, 'data', 'images.json');
const WIDTHS = [480, 800, 1280, 1920];
const QUALITY = 80;
const OG_SOURCE = 'dsc8813'; // slug used for the default share image
const EXT = /\.(jpe?g|png|tiff?|webp|heic)$/i;
const force = process.argv.includes('--force');

// Shared grade: brown shadows, cream highlights, moderate saturation.
// out = a * in + b, per channel (R, G, B).
function grade(img) {
  return img
    .modulate({ saturation: 0.9 })
    .linear([0.97, 0.955, 0.92], [8, 5, 2]);
}

export function slugify(file) {
  let base = path.basename(file, path.extname(file)).toLowerCase();
  const flickr = base.match(/^(\d{10,12})_[0-9a-f]+_[a-z]$/); // 51371054266_fd4a33a75a_b
  if (flickr) return `lic-${flickr[1]}`;
  base = base.replace(/\s*-\s*copie$/, '');
  return base.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function listSources() {
  const files = [];
  for (const dir of SOURCES) {
    const abs = path.join(ROOT, dir);
    let entries = [];
    try { entries = await fs.readdir(abs, { withFileTypes: true }); } catch { continue; }
    for (const e of entries) if (e.isFile() && EXT.test(e.name)) files.push(path.join(abs, e.name));
  }
  return files;
}

async function isFresh(src, out) {
  try {
    const [a, b] = await Promise.all([fs.stat(src), fs.stat(out)]);
    return b.mtimeMs >= a.mtimeMs;
  } catch { return false; }
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
  const files = await listSources();
  const manifest = {};
  let made = 0;

  for (const src of files) {
    const slug = slugify(src);
    if (manifest[slug]) throw new Error(`Duplicate slug "${slug}" for ${src}`);
    const meta = await sharp(src).rotate().metadata();
    // after rotate(), metadata still reports the stored orientation; swap when needed
    const swap = (meta.orientation || 1) >= 5;
    const W = swap ? meta.height : meta.width;
    const H = swap ? meta.width : meta.height;
    const widths = [...new Set(WIDTHS.filter((w) => w < W).concat(W > 1920 ? [] : [W]))]
      .filter((w) => w <= 1920).sort((a, b) => a - b);

    for (const w of widths) {
      const out = path.join(OUT_DIR, `${slug}-${w}.webp`);
      if (!force && (await isFresh(src, out))) continue;
      await grade(sharp(src).rotate().resize({ width: w, withoutEnlargement: true }))
        .webp({ quality: QUALITY, effort: 5 })
        .toFile(out);
      made++;
    }
    const { dominant } = await sharp(src).resize(64).stats();
    const hex = '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('');
    manifest[slug] = { width: W, height: H, widths, color: hex, source: path.relative(ROOT, src).replace(/\\/g, '/') };
    process.stdout.write('.');
  }

  // Open Graph image 1200x630
  const og = files.find((f) => slugify(f) === OG_SOURCE) || files[0];
  if (og) {
    await grade(sharp(og).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' }))
      .webp({ quality: 82 })
      .toFile(path.join(ROOT, 'public', 'og.webp'));
  }

  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await fs.writeFile(MANIFEST, JSON.stringify(sorted, null, 1) + '\n');
  console.log(`\n${files.length} photos, ${made} WebP written, manifest: data/images.json`);
}

main().catch((e) => { console.error(e); process.exit(1); });
