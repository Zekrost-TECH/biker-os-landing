import { defineConfig } from "@elurjs/kit";
import { generateSitemap, generateRobots } from "@elurjs/kit/seo";
import type { ElurKitIntegration } from "@elurjs/kit";

const SITE_URL = "https://bikeros.co";

const sitemapIntegration: ElurKitIntegration = {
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
