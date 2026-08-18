import { defineConfig } from "vite";
import { resolve } from "path";

const here = import.meta.dirname;

export default defineConfig({
  publicDir: false,
  build: {
    outDir: resolve(here, "dist/_nix-js"),
    emptyOutDir: false,
    rollupOptions: {
      input: resolve(here, ".nix-js/entry-client.ts"),
      output: {
        entryFileNames: "entry-client.js",
        chunkFileNames: "[name]-[hash].js",
        assetFileNames: "[name]-[hash][extname]",
      },
    },
  },
});