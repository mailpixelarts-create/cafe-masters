import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, basename, extname } from 'path';
import { mkdir } from 'fs/promises';

const INPUT_DIR = join(process.cwd(), 'public', 'images');
const OUTPUT_DIR = join(process.cwd(), 'public', 'images', 'optimized');
const SIZES = [400, 800, 1200];
const QUALITY = 80;

async function getImages(dir) {
  const entries = await readdir(dir);
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry);
    const s = await stat(full);
    if (s.isFile() && /\.jpe?g$/i.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

async function processImage(filePath) {
  const name = basename(filePath, extname(filePath));
  const meta = await sharp(filePath).metadata();
  const origW = meta.width || 0;

  // Generate WebP at each responsive width
  for (const w of SIZES) {
    if (w > origW) continue; // don't upscale
    const outName = `${name}-${w}w.webp`;
    const outPath = join(OUTPUT_DIR, outName);
    await sharp(filePath)
      .resize(w, null, { withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(outPath);
  }

  // Also generate full-size WebP (original width)
  const fullWebp = join(OUTPUT_DIR, `${name}-full.webp`);
  await sharp(filePath)
    .webp({ quality: QUALITY })
    .toFile(fullWebp);

  console.log(`  ✓ ${name} (${origW}w)`);
}

async function main() {
  console.log('🎨 Optimizing images...\n');

  await mkdir(OUTPUT_DIR, { recursive: true });

  const images = await getImages(INPUT_DIR);
  console.log(`Found ${images.length} JPG images\n`);

  for (const img of images) {
    await processImage(img);
  }

  console.log(`\n✅ Done — optimized images written to public/images/optimized/`);
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
