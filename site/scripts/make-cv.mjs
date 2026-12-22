/* Prints resume/Thomas-Reinhardt-CV.html to PDF with the installed Chrome or Edge.
   The old file name stays alive because links in past applications point to it. */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(site, "..");
const browser = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => fs.existsSync(p));
if (!browser) throw new Error("Chrome or Edge not found");

const work = fs.mkdtempSync(path.join(os.tmpdir(), "cv-"));
const pdf = path.join(work, "cv.pdf");
execFileSync(browser, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files", "--virtual-time-budget=4000", `--user-data-dir=${path.join(work, "profile")}`, `--print-to-pdf=${pdf}`, pathToFileURL(path.join(site, "resume", "Thomas-Reinhardt-CV.html")).href], { stdio: "ignore", timeout: 60000 });
for (const name of ["Thomas-Reinhardt-CV.pdf", "Thomas-Reinhardt-Resume.pdf"]) fs.copyFileSync(pdf, path.join(root, name));
/* Chrome can hold its profile for a moment longer; a leftover temp folder is no reason to fail. */
try { fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
console.log("CV written:", Math.round(fs.statSync(path.join(root, "Thomas-Reinhardt-CV.pdf")).size / 1024), "KB");
