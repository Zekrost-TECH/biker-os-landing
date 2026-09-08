import { defineConfig } from "vite";
import { resolve } from "path";
import elurPlugin from '@elurjs/vite-plugin-elur'

const here = import.meta.dirname;

export default defineConfig({
  plugins: [elurPlugin()],
  publicDir: false,
  build: {
    emptyOutDir: false,
    rollupOptions: {
      input: resolve(here, ".elur/entry-client.ts"),
      output: {
        entryFileNames: "entry-client.js",
        chunkFileNames: "[name]-[hash].js",
        assetFileNames: "[name]-[hash][extname]",
      },
    },
  },
});
