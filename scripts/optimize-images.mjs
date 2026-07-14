// Generates .webp siblings for every screenshot under public/screens,
// including subfolders like screens/real. Run after dropping new screenshots:
//   node scripts/optimize-images.mjs
// ScreenFrame emits a <source> for the .webp, so every .png here MUST have one
// or the <picture> commits to a 404 and the image breaks.
import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const root = new URL('../public/screens/', import.meta.url).pathname;

async function pngsUnder(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const out = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await pngsUnder(full)));
    else if (e.name.endsWith('.png')) out.push(full);
  }
  return out;
}

const files = await pngsUnder(root);
for (const src of files) {
  const out = src.replace(/\.png$/, '.webp');
  await sharp(src).webp({ quality: 82 }).toFile(out);
  console.log(`${path.relative(root, src)} → ${path.relative(root, out)}`);
}
console.log(`Done: ${files.length} screenshots converted.`);
