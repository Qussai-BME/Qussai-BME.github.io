// Fails if any two text boxes in <main> overlap, on every portfolio page at 390, 768 and 1280 px. Run after `npm run build`.
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import http from "node:http";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(dist, p); if (!existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); res.end(readFileSync(f)); }).listen(0);
await new Promise((r) => server.on("listening", r));
const base = `http://127.0.0.1:${server.address().port}`;
const routes = ["/", "/research/", "/surgintent/", "/systems/", "/translation/", "/outputs/", "/about/", "/cv/", "/contact/", "/research/metric-integrity/", "/research/minirocket-domain-shift/", "/research/lite-dan/", "/research/eeg-evaluation/", "/research/transparent-eeg-emg-fusion/", "/research/control-utility/"];
const find = () => {
  const els = [...document.querySelectorAll("main *")].filter((e) => {
    if (e.closest("svg") || ["SCRIPT", "STYLE"].includes(e.tagName)) return false;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) return false;
    const cs = getComputedStyle(e); if (cs.visibility === "hidden" || cs.display === "none" || cs.opacity === "0") return false;
    const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2;
  });
  const boxes = els.map((e) => { const range = document.createRange(); range.selectNodeContents(e); return { e, rs: [...range.getClientRects()].filter((r) => r.width > 2 && r.height > 2), t: e.textContent.trim().slice(0, 40) }; });
  const out = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j]; if (a.e.contains(b.e) || b.e.contains(a.e)) continue;
    let hit = false;
    for (const r1 of a.rs) { for (const r2 of b.rs) { const ox = Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left), oy = Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top); if (ox > 3 && oy > 3 && ox * oy > 40) { hit = true; break; } } if (hit) break; }
    if (hit) out.push(`${a.t} | ${b.t}`);
  }
  return out;
};
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let total = 0;
for (const w of [390, 768, 1280]) for (const r of routes) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  await page.goto(base + r); await page.waitForTimeout(250);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(20); }
  const res = await page.evaluate(find); total += res.length;
  for (const x of res.slice(0, 3)) console.log(`OVERLAP ${r} @${w}: ${x}`);
  await page.close();
}
await browser.close(); server.close();
console.log(`overlap-check: ${total} overlapping text boxes across ${routes.length * 3} page views`);
process.exit(total ? 1 : 0);
