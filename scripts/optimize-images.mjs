// Creates web-optimized WebP copies of the site photos.
//
//   public/*.png|jpg            -> public/img/home/<slug>.webp      (home page photos)
//   public/gallery/*.png|jpg    -> public/img/gallery/<slug>.webp   (full size, for the lightbox)
//                               -> public/img/gallery/thumb/<slug>.webp (grid thumbnails)
//
// It also writes src/data/gallery-manifest.json so the Gallery page picks up
// every photo in public/gallery automatically. Runs before `npm run dev` / `npm run build`.
// Originals are never modified; unchanged photos are skipped.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const IMG_RE = /\.(png|jpe?g|webp)$/i;
const SKIP = new Set(['logo.png', 'favicon.png']);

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

// Logo: trim the transparent padding and shrink for the header/footer.
const logoSrc = path.join(pub, 'logo.png');
const logoDest = path.join(pub, 'img', 'logo.webp');
if (fs.existsSync(logoSrc) && !(fs.existsSync(logoDest) && fs.statSync(logoDest).mtimeMs >= fs.statSync(logoSrc).mtimeMs)) {
  fs.mkdirSync(path.dirname(logoDest), { recursive: true });
  await sharp(logoSrc).trim().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 90 }).toFile(logoDest);
  converted++;
}

// Home page photos
for (const file of fs.readdirSync(pub).filter((f) => IMG_RE.test(f) && !SKIP.has(f))) {
  const r = await convert(path.join(pub, file), path.join(pub, 'img/home', `${slugify(file)}.webp`), 1600, 78);
  converted += r.converted;
}

// Gallery photos
const galleryDir = path.join(pub, 'gallery');
const manifest = [];
if (fs.existsSync(galleryDir)) {
  const files = fs.readdirSync(galleryDir).filter((f) => IMG_RE.test(f)).sort();
  for (const file of files) {
    const slug = slugify(file);
    const src = path.join(galleryDir, file);
    const full = await convert(src, path.join(pub, 'img/gallery', `${slug}.webp`), 1800, 80);
    await convert(src, path.join(pub, 'img/gallery/thumb', `${slug}.webp`), 640, 72);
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

fs.writeFileSync(path.join(root, 'src/data/gallery-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`[images] ${converted} converted, ${manifest.length} gallery photos in manifest`);
