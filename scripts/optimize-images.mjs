// Generates .webp siblings for every screenshot in public/screens.
// Run after dropping new screenshots: node scripts/optimize-images.mjs
// ScreenFrame serves the .webp with the .png as fallback.
import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const dir = new URL('../public/screens/', import.meta.url).pathname;
const files = (await readdir(dir)).filter((f) => f.endsWith('.png'));

for (const f of files) {
  const src = path.join(dir, f);
  const out = src.replace(/\.png$/, '.webp');
  await sharp(src).webp({ quality: 82 }).toFile(out);
  console.log(`${f} → ${path.basename(out)}`);
}
console.log(`Done: ${files.length} screenshots converted.`);
