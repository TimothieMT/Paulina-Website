#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(process.cwd());
const publicDir = path.join(root, 'public');
const outDir = path.join(publicDir, 'optimized');

const IMAGES = [
  { name: 'titelbild', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'forestBeach', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'psychotherapie', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'couple', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'persoenlichkeitsentwicklung', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'angstbewältigung', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'familientherapie', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'park', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'kids', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'clouds-4811772_1280', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'uebermich', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'titelzwei', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'place', exts: ['png', 'jpg', 'jpeg'] },
  { name: 'Logo', exts: ['png', 'jpg', 'jpeg'] },
  { name: 'sexuality', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'forest', exts: ['jpg', 'jpeg', 'png'] },
  { name: 'entspannt', exts: ['jpg', 'jpeg', 'png'] },
];

const SIZES = [320, 400, 600, 800, 1200, 1600];

async function ensureDir(dir) {
  await fs.promises.mkdir(dir, { recursive: true });
}

async function findSourceFile(baseName, exts) {
  // Prefer images in public root
  for (const ext of exts) {
    const p = path.join(publicDir, `${baseName}.${ext}`);
    try {
      await fs.promises.access(p, fs.constants.R_OK);
      return p;
    } catch { }
  }
  // Fallback: project root (less likely)
  for (const ext of exts) {
    const p = path.join(root, `${baseName}.${ext}`);
    try {
      await fs.promises.access(p, fs.constants.R_OK);
      return p;
    } catch { }
  }
  return null;
}

async function convertOne(srcPath, baseName) {
  const buf = await fs.promises.readFile(srcPath);
  const results = [];
  for (const w of SIZES) {
    const pipe = sharp(buf).resize({ width: w, withoutEnlargement: true });
    const webpOut = path.join(outDir, `${baseName}-${w}.webp`);
    const avifOut = path.join(outDir, `${baseName}-${w}.avif`);
    await pipe.webp({ quality: 78 }).toFile(webpOut);
    await pipe.avif({ quality: 45 }).toFile(avifOut);
    results.push(webpOut, avifOut);
  }
  return results;
}

async function main() {
  console.log('[images] optimizing to public/optimized ...');
  await ensureDir(outDir);

  for (const img of IMAGES) {
    const src = await findSourceFile(img.name, img.exts);
    if (!src) {
      console.warn(`[images] source not found for ${img.name} (looked for ${img.exts.join(', ')})`);
      continue;
    }
    try {
      const files = await convertOne(src, img.name);
      console.log(`[images] generated ${files.length} files for ${img.name}`);
    } catch (e) {
      console.error(`[images] failed for ${img.name}:`, e?.message || e);
    }
  }
  console.log('[images] done');
}

main().catch((e) => {
  console.error('[images] fatal:', e);
  process.exit(1);
});
