/**
 * Generates the responsive image variants that lib/imageLoader.ts points at.
 *
 * Runs as `prebuild`, so `npm run build` picks it up with no extra step. Output
 * goes to public/_gen, which is gitignored: adding a drawing still means
 * dropping one file into public/ and nothing else.
 *
 * Variants are only ever downscales (`withoutEnlargement`), so a source
 * narrower than a requested width yields a copy at its own size. That costs a
 * little disk in a gitignored folder and buys the loader the right to assume
 * every <path>-<width>.webp exists, with no intrinsic-size manifest to keep in
 * sync at runtime.
 *
 * public/backdrops is skipped: those two are CSS background-image, so they
 * never pass through next/image.
 */
import { readdir, mkdir, stat, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { ALL_WIDTHS } from '../lib/imageWidths.mjs';

const PUBLIC = 'public';
const OUT = path.join(PUBLIC, '_gen');
const SKIP = new Set([path.join(PUBLIC, 'backdrops'), OUT]);
const QUALITY = 76;

/** Every .webp under public/, minus the skipped directories. */
async function collect(dir, found = []) {
  if (SKIP.has(dir)) return found;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(full, found);
    else if (entry.name.endsWith('.webp')) found.push(full);
  }
  return found;
}

/** True when the variant is present and no older than its source. */
async function isFresh(variant, sourceMtime) {
  try {
    return (await stat(variant)).mtimeMs >= sourceMtime;
  } catch {
    return false;
  }
}

const sources = await collect(PUBLIC);
let written = 0;
let skipped = 0;
let bytes = 0;

for (const source of sources) {
  const rel = path.relative(PUBLIC, source).replace(/\.webp$/, '');
  const sourceMtime = (await stat(source)).mtimeMs;
  // read once: sharp keeps a file handle open on a path input, which on
  // Windows blocks anything that later wants to rewrite the source
  let buf = null;

  for (const width of ALL_WIDTHS) {
    const out = path.join(OUT, `${rel}-${width}.webp`);
    if (await isFresh(out, sourceMtime)) {
      skipped++;
      continue;
    }
    buf ??= await readFile(source);
    const data = await sharp(buf)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toBuffer();
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, data);
    written++;
    bytes += data.length;
  }
}

console.log(
  `gen-images: ${sources.length} sources, ${written} variants written ` +
    `(${(bytes / 1048576).toFixed(1)} MB), ${skipped} already current`
);
