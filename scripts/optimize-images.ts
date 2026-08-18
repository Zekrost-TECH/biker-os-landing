// ============================================================================
// Responsive image optimization — generates `<base>-<width>w.webp` variants
// for the phone screenshots, matching the srcset emitted by the kit's
// `image()` helper (which references `<base>-<width>w.<ext>` files).
// Run: bun run scripts/optimize-images.ts
// ============================================================================

import sharp from "sharp";
import { readdir } from "node:fs/promises";
import { resolve, join, basename, extname } from "node:path";

const SCREENSHOTS_DIR = resolve(process.cwd(), "public", "images", "screenshots");
const WIDTHS = [343, 480, 640, 686, 800];
const QUALITY = 78;

async function main() {
  const files = (await readdir(SCREENSHOTS_DIR)).filter((f) => f.endsWith(".webp") && !/-\d+w\.webp$/.test(f));

  if (files.length === 0) {
    console.log("No source screenshots found in public/images/screenshots/.");
    return;
  }

  for (const file of files) {
    const input = join(SCREENSHOTS_DIR, file);
    const base = basename(file, extname(file));
    const source = sharp(input).rotate();

    for (const width of WIDTHS) {
      const output = join(SCREENSHOTS_DIR, `${base}-${width}w.webp`);
      const meta = await source.clone().metadata();
      if (width >= (meta.width ?? width)) continue;

      const out = await source
        .clone()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(output);

      console.log(`${file} → ${basename(output)} (${out.width}x${out.height}, ${Math.round(out.size / 1024)}KiB)`);
    }
  }

  console.log("✓ Screenshot variants generated.");
}

main().catch((err) => {
  console.error("Failed:", err);
  process.exit(1);
});