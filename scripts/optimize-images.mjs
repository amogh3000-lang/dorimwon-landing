// Reusable maintenance script: resizes + converts public/images/*.{jpg,jpeg,png} to WebP.
// Usage: node scripts/optimize-images.mjs
// Rules: long edge capped at 1920px (kept as-is if already smaller), WebP quality 84,
// EXIF orientation respected automatically by sharp. Run this after adding any new
// source photo to public/images before referencing it from src/data/media.ts.
import { readdirSync, statSync, unlinkSync } from "node:fs";
import { extname, join } from "node:path";
import sharp from "sharp";

const IMAGES_DIR = join(process.cwd(), "public", "images");
const MAX_DIMENSION = 1920;
const WEBP_QUALITY = 84;

async function convert(filename) {
  const inputPath = join(IMAGES_DIR, filename);
  const ext = extname(filename).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) return null;

  const outputName = filename.slice(0, -ext.length) + ".webp";
  const outputPath = join(IMAGES_DIR, outputName);

  const before = statSync(inputPath).size;
  const image = sharp(inputPath).rotate(); // .rotate() with no args = auto-orient from EXIF, then strip it
  const metadata = await image.metadata();
  const longEdge = Math.max(metadata.width ?? 0, metadata.height ?? 0);

  const pipeline =
    longEdge > MAX_DIMENSION
      ? image.resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: "inside", withoutEnlargement: true })
      : image;

  await pipeline.webp({ quality: WEBP_QUALITY }).toFile(outputPath);
  const after = statSync(outputPath).size;

  return { filename, inputPath, outputName, before, after };
}

const results = [];
for (const filename of readdirSync(IMAGES_DIR)) {
  const result = await convert(filename);
  if (result) results.push(result);
}

const leftoverOriginals = [];
for (const r of results) {
  const beforeMb = (r.before / 1024 / 1024).toFixed(2);
  const afterMb = (r.after / 1024 / 1024).toFixed(2);
  const reduction = (100 - (r.after / r.before) * 100).toFixed(0);
  console.log(`${r.filename} -> ${r.outputName}: ${beforeMb}MB -> ${afterMb}MB (-${reduction}%)`);

  try {
    unlinkSync(r.inputPath);
  } catch {
    // Windows sometimes keeps a brief lock on a file this process just read via sharp, even
    // after toFile() resolves. Leave it — delete it manually once this script has exited.
    leftoverOriginals.push(r.filename);
  }
}

if (leftoverOriginals.length > 0) {
  console.log(
    `\nCould not delete (still locked by the OS) — remove these manually now that the script has exited:\n` +
      leftoverOriginals.map((f) => `  public/images/${f}`).join("\n")
  );
}
