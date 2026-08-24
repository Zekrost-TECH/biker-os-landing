import { defineConfig } from "vite";
import { resolve } from "path";
import nixJsPlugin from '@deijose/vite-plugin-nix-js'

const here = import.meta.dirname;

export default defineConfig({
  plugins: [nixJsPlugin()],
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