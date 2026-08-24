import { defineConfig } from "@deijose/nix-js-kit";
import { generateSitemap, generateRobots } from "@deijose/nix-js-kit/seo";
import type { NixKitIntegration } from "@deijose/nix-js-kit";

const SITE_URL = "https://bikeros.co";

const sitemapIntegration: NixKitIntegration = {
  name: "bikeros-sitemap",
  build: async (result) => {
    const outDir = (result as { outDir: string }).outDir;
    await generateSitemap({
      siteUrl: SITE_URL,
      outDir,
      urls: [
        { url: "/", priority: 1.0, changefreq: "weekly" },
        { url: "/crear-club", priority: 0.9, changefreq: "monthly" },
      ],
    });
    await generateRobots({
      siteUrl: SITE_URL,
      outDir,
    });
    console.log("✓ Generated sitemap.xml + robots.txt (via build hook)");
  },
};

export default defineConfig({
  images: {
    quality: 78,
  },
  integrations: [sitemapIntegration],
});
