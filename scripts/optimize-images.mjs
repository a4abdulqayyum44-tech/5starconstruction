// Creates web-optimized WebP copies of the site photos.
//
//   images-src/logo.png             -> public/img/logo.webp
//   images-src/*.png|jpg            -> public/img/home/<slug>.webp          (home page photos)
//   images-src/gallery/*.png|jpg    -> public/img/gallery/<slug>.webp       (full size, for the lightbox)
//                                   -> public/img/gallery/thumb/<slug>.webp (grid thumbnails)
//
// Originals live in images-src/ (outside public/) so they are NOT copied into dist;
// only the optimized WebP files in public/img are deployed.
//
// It also writes src/data/gallery-manifest.json so the Gallery page picks up
// every photo in images-src/gallery automatically. Runs before `npm run dev` / `npm run build`.
// Originals are never modified; unchanged photos are skipped, and WebP files whose
// original was deleted are removed.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'images-src');
const out = path.join(root, 'public', 'img');
const IMG_RE = /\.(png|jpe?g|webp)$/i;
const SKIP = new Set(['logo.png']);

export const slugify = (name) =>
  name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

async function convert(src, dest, width, quality) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const fresh = fs.existsSync(dest) && fs.statSync(dest).mtimeMs >= fs.statSync(src).mtimeMs;
  if (!fresh) {
    await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(dest);
  }
  const meta = await sharp(dest).metadata();
  return { width: meta.width, height: meta.height, converted: !fresh };
}

let converted = 0;
let removed = 0;

// Delete WebP files in `dir` that no longer have an original.
function prune(dir, keep) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.webp') && !keep.has(f)) {
      fs.rmSync(path.join(dir, f));
      removed++;
    }
  }
}

// Logo: trim the transparent padding and shrink for the header/footer.
const logoSrc = path.join(srcDir, 'logo.png');
const logoDest = path.join(out, 'logo.webp');
if (fs.existsSync(logoSrc) && !(fs.existsSync(logoDest) && fs.statSync(logoDest).mtimeMs >= fs.statSync(logoSrc).mtimeMs)) {
  fs.mkdirSync(path.dirname(logoDest), { recursive: true });
  await sharp(logoSrc).trim().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 90 }).toFile(logoDest);
  converted++;
}

// Home page photos
const homeKeep = new Set();
for (const file of fs.readdirSync(srcDir).filter((f) => IMG_RE.test(f) && !SKIP.has(f))) {
  const name = `${slugify(file)}.webp`;
  homeKeep.add(name);
  const r = await convert(path.join(srcDir, file), path.join(out, 'home', name), 1600, 78);
  converted += r.converted;
}
prune(path.join(out, 'home'), homeKeep);

// Gallery photos
const galleryDir = path.join(srcDir, 'gallery');
const manifest = [];
const galleryKeep = new Set();
if (fs.existsSync(galleryDir)) {
  const files = fs.readdirSync(galleryDir).filter((f) => IMG_RE.test(f)).sort();
  for (const file of files) {
    const slug = slugify(file);
    const src = path.join(galleryDir, file);
    galleryKeep.add(`${slug}.webp`);
    const full = await convert(src, path.join(out, 'gallery', `${slug}.webp`), 1800, 80);
    await convert(src, path.join(out, 'gallery/thumb', `${slug}.webp`), 640, 72);
    converted += full.converted;
    manifest.push({
      file,
      src: `/img/gallery/${slug}.webp`,
      thumb: `/img/gallery/thumb/${slug}.webp`,
      width: full.width,
      height: full.height,
    });
  }
}
prune(path.join(out, 'gallery'), galleryKeep);
prune(path.join(out, 'gallery/thumb'), galleryKeep);

fs.writeFileSync(path.join(root, 'src/data/gallery-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`[images] ${converted} converted, ${removed} stale removed, ${manifest.length} gallery photos in manifest`);
