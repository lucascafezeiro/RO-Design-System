import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const libSrc = path.resolve(rootDir, "../../packages/design-system/src");

export default defineConfig({
  // Base relativa: o mesmo build funciona em /latest/ e em /vX.Y.Z/ (GitHub Pages
  // versionado). O roteamento usa HashRouter, então não depende do path da URL.
  base: "./",
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: "@lucascafezeiro/ro-design-system",
        replacement: path.join(libSrc, "index.ts"),
      },
      { find: "@", replacement: libSrc },
    ],
  },
  server: {
    port: 5174,
  },
});
