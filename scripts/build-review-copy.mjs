// Renders every portfolio page from dist/ into one proofreading file: docs/review-copy.html.
// Run after `npm run build`. Set CHROME_PATH if Playwright cannot find its browser.
import { chromium } from "playwright";
import { build } from "esbuild";
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import http from "node:http";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".pdf": "application/pdf", ".xml": "application/xml", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(dist, p); if (!existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); res.end(readFileSync(f));
}).listen(0);
await new Promise((r) => server.on("listening", r));
const base = `http://127.0.0.1:${server.address().port}`;
const out = await build({ entryPoints: [path.join(root, "client/src/content/routes.ts")], bundle: true, write: false, format: "esm", platform: "node", logLevel: "error" });
const { routeMeta } = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const parts = [];
for (const r of routeMeta) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  await page.goto(base + (r.path === "/" ? "/" : r.path + "/")); await page.waitForTimeout(300);
  const html = await page.evaluate(() => {
    const m = document.querySelector("main") || document.querySelector("#root");
    const c = m.cloneNode(true);
    c.querySelectorAll("script,style,nav,svg").forEach((n) => n.remove());
    c.querySelectorAll("img").forEach((i) => { const p = document.createElement("p"); p.className = "img"; p.textContent = "[Image] " + (i.getAttribute("alt") || ""); i.replaceWith(p); });
    c.querySelectorAll("*").forEach((n) => { for (const a of [...n.attributes]) if (!["href"].includes(a.name)) n.removeAttribute(a.name); });
    return c.innerHTML;
  });
  parts.push(`<section class="route"><h1 class="route-title">${r.path} — ${r.title}</h1>${html}</section>`);
  await page.close();
}
await browser.close(); server.close();
const dossiers = readdirSync(path.join(root, "client/public")).filter((d) => existsSync(path.join(root, "client/public", d, "evidence.html")));
for (const d of dossiers) {
  const h = readFileSync(path.join(root, "client/public", d, "index.html"), "utf8");
  const body = (h.match(/<body[^>]*>([\s\S]*)<\/body>/) || [, ""])[1].replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  parts.push(`<section class="route"><h1 class="route-title">/${d}/ (shared by direct link, noindex)</h1>${body}</section>`);
}
const stamp = new Date().toISOString().slice(0, 10);
writeFileSync(path.join(root, "docs/review-copy.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Review copy — ${stamp}</title><style>body{font:16px/1.6 Georgia,serif;max-width:780px;margin:2rem auto;padding:0 1rem;color:#14241f}h1.route-title{font:700 1.1rem system-ui;background:#0d6b66;color:#fff;padding:.5rem .75rem;margin:3rem 0 1rem}h1,h2,h3{line-height:1.2}p.img{font:italic .85rem system-ui;color:#97472f;border-left:3px solid #97472f;padding-left:.6rem}a{color:#0d6b66}table{border-collapse:collapse;font-size:.85rem}td,th{border:1px solid #ccc;padding:.3rem .5rem}</style></head><body><p style="font:.85rem system-ui">Proofreading copy generated on ${stamp} from the built site. Layout is simplified; images appear as captions. Read it for wording, not for design.</p>${parts.join("\n")}</body></html>`);
console.log("review copy:", parts.length, "sections");
