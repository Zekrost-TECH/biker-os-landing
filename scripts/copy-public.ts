// ============================================================================
// Copy public/ files to dist/ (el build del kit no lo hace automáticamente)
// ============================================================================

import { cp, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, join } from "node:path";

async function main() {
  const root = resolve(process.cwd());
  const publicDir = join(root, "public");
  const distDir = join(root, "dist");

  if (!existsSync(publicDir)) {
    console.log("No public/ directory found, skipping.");
    return;
  }

  await mkdir(distDir, { recursive: true });
  await cp(publicDir, distDir, { recursive: true });
  console.log("✓ Copied public/ to dist/");
}

main().catch((err) => {
  console.error("Failed to copy public files:", err);
  process.exit(1);
});