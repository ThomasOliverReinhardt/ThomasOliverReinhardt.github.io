import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(currentDir, "..");

const mimeTypes: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
};

function serveRootStaticAssets(): Plugin {
  return {
    name: "serve-root-static-assets",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url ?? "").split("?")[0];
        if (
          cleanUrl.startsWith("/images/") ||
          cleanUrl.startsWith("/fonts/") ||
          cleanUrl.startsWith("/videos/") ||
          cleanUrl === "/favicon.svg" ||
          cleanUrl === "/Thomas-Reinhardt-Resume.pdf"
        ) {
          const targetPath = path.join(repoRoot, cleanUrl.replace(/^\//, ""));
          const normalized = path.normalize(targetPath);
          if (normalized.startsWith(repoRoot) && fs.existsSync(normalized) && fs.statSync(normalized).isFile()) {
            const ext = path.extname(normalized).toLowerCase();
            res.setHeader("Content-Type", mimeTypes[ext] ?? "application/octet-stream");
            fs.createReadStream(normalized).pipe(res);
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [react(), tailwindcss(), serveRootStaticAssets()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
