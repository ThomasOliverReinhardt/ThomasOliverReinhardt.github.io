import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, "..");
const repoRoot = path.resolve(siteDir, "..");
const distDir = path.join(siteDir, "dist");
const distAssetsDir = path.join(distDir, "assets");
const rootAssetsDir = path.join(repoRoot, "assets");

if (!fs.existsSync(distDir) || !fs.existsSync(path.join(distDir, "index.html"))) {
  throw new Error("Build output missing at site/dist/index.html");
}

// Replace root assets cleanly so GitHub Pages serves only current bundles
fs.rmSync(rootAssetsDir, { recursive: true, force: true });
fs.mkdirSync(rootAssetsDir, { recursive: true });

for (const file of fs.readdirSync(distAssetsDir)) {
  fs.copyFileSync(path.join(distAssetsDir, file), path.join(rootAssetsDir, file));
}

fs.copyFileSync(path.join(distDir, "index.html"), path.join(repoRoot, "index.html"));

// Remove legacy build leftovers from earlier site setups if present
const legacyFiles = [
  "static-index.html",
  "screenshot.jpeg",
  "file.svg",
  "globe.svg",
  "window.svg",
  "_headers",
  ".assetsignore",
];
for (const rel of legacyFiles) {
  const fp = path.join(repoRoot, rel);
  if (fs.existsSync(fp)) {
    fs.rmSync(fp, { force: true });
  }
}
const legacyVite = path.join(repoRoot, ".vite");
if (fs.existsSync(legacyVite)) {
  fs.rmSync(legacyVite, { recursive: true, force: true });
}

// Verify root assets exist
for (const reqFile of ["index.html", ".nojekyll", "favicon.svg", "Thomas-Reinhardt-CV.pdf", "Thomas-Reinhardt-Resume.pdf"]) {
  if (!fs.existsSync(path.join(repoRoot, reqFile))) {
    throw new Error(`Missing required GitHub Pages root file: ${reqFile}`);
  }
}

console.log(`Synced Vite build -> ${repoRoot} (${fs.readdirSync(rootAssetsDir).length} asset files)`);
