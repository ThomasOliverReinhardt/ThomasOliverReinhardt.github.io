/* Writes the finished page into dist/index.html, so search engines, link previews
   and people without JavaScript get the full text instead of an empty page. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(site, "dist", "index.html");
const { render } = await import(pathToFileURL(path.join(site, "dist-ssr", "entry-server.js")).href);

const html = fs.readFileSync(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("Placeholder <!--app--> not found in dist/index.html");
const body = render();
fs.writeFileSync(file, html.replace("<!--app-->", () => body));
fs.rmSync(path.join(site, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${Math.round(body.length / 1024)} KB of HTML`);
