import { readFileSync, readdirSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";

const staticFiles = [
  "manifest.json",
  ...readdirSync("images").map((name) => `images/${name}`),
];

// Copy static files into dist, and rebuild when they change in watch mode.
const copyStaticFiles = (): Plugin => ({
  name: "copy-static-files",
  buildStart() {
    for (const file of staticFiles) {
      this.addWatchFile(file);
      this.emitFile({
        type: "asset",
        fileName: file,
        source: readFileSync(file),
      });
    }
  },
});

export default defineConfig({
  plugins: [copyStaticFiles()],
  build: {
    modulePreload: false,
    rollupOptions: {
      input: "src/background.ts",
      output: { entryFileNames: "[name].js" },
    },
  },
});
