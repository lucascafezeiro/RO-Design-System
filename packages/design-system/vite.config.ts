import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// Externos exatos + todas as subpastas de primereact/lucide (ex.: primereact/button).
const EXTERNOS = new Set([
  "react",
  "react-dom",
  "react/jsx-runtime",
  "primeicons",
  "clsx",
  "tailwind-merge",
]);

const ehExterno = (id: string) =>
  EXTERNOS.has(id) ||
  id === "primereact" ||
  id.startsWith("primereact/") ||
  id === "lucide-react" ||
  id.startsWith("lucide-react/");

export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ["src"],
      tsconfigPath: path.resolve(rootDir, "tsconfig.json"),
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "src"),
    },
  },
  build: {
    lib: {
      entry: path.resolve(rootDir, "src/index.ts"),
      name: "RODesignSystem",
      formats: ["es", "cjs"],
      fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
      cssFileName: "ro-design-system",
    },
    sourcemap: true,
    rollupOptions: {
      external: ehExterno,
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
