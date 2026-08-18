// ============================================================================
// Genera sitemap.xml + robots.txt después del build SSG
// ============================================================================

import { generateSitemap, generateRobots } from "@deijose/nix-js-kit/seo";

const SITE_URL = "https://bikeros.co";

await generateSitemap({
  siteUrl: SITE_URL,
  outDir: "dist",
  urls: [
    { url: "/", priority: 1.0, changefreq: "weekly" },
    { url: "/crear-club", priority: 0.9, changefreq: "monthly" },
  ],
});

await generateRobots({
  siteUrl: SITE_URL,
  outDir: "dist",
});

console.log("✓ Generated sitemap.xml + robots.txt");