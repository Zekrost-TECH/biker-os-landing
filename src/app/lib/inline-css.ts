// ============================================================================
// Inline CSS — lee todos los estilos, los minifica y los envía en un solo
// <style> (cero peticiones render-blocking: todo viaja dentro del HTML)
// ============================================================================

import { readFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { transform } from "esbuild";

export async function getInlineCss(): Promise<string> {
  const root = resolve(process.cwd());
  const stylesDir = join(root, "src", "styles");

  // Mismo orden de import que el layout original de Astro
  const files = [
    "base.css",
    "nav.css",
    "hero.css",
    "marquee.css",
    "stats.css",
    "problem.css",
    "features.css",
    "showcase.css",
    "how.css",
    "pricing.css",
    "security.css",
    "faq.css",
    "cta.css",
    "signup.css",
    "footer.css",
    "notfound.css",
  ];

  const parts: string[] = [];
  for (const file of files) {
    try {
      const content = await readFile(join(stylesDir, file), "utf8");
      parts.push(content);
    } catch {
      // Skip missing files
    }
  }

  const { code } = await transform(parts.join("\n\n"), {
    loader: "css",
    minify: true,
  });
  return code;
}