// Browser checks on the built site (dist/): responsive overflow, headings, alt text,
// accessible names, console errors, internal links, keyboard focus, mobile menu and
// axe-core accessibility scans. Optional env: SCREENSHOTS=<dir>, REPORT=<file.json>.
// Pages are tested with reduced motion enabled so entrance animations do not distort
// contrast measurements; reduced-motion support itself is checked in check-site.mjs.
import { chromium } from "playwright";
import http from "node:http";
import { existsSync, readFileSync, mkdirSync, writeFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const axeSource = readFileSync(path.join(root, "node_modules/axe-core/axe.min.js"), "utf8");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".pdf": "application/pdf", ".xml": "application/xml", ".txt": "text/plain", ".json": "application/json" };

// Static server that mimics GitHub Pages: directory index files, 404.html for unknown paths.
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(dist, p);
  if (existsSync(f) && statSync(f).isDirectory()) {
    if (!p.endsWith("/")) { res.writeHead(301, { Location: p + "/" }); return res.end(); }
    f = path.join(f, "index.html");
  }
  if (!existsSync(f)) { res.writeHead(404, { "Content-Type": "text/html" }); return res.end(readFileSync(path.join(dist, "404.html"))); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const portfolioRoutes = ["/", "/research/", "/surgintent/", "/systems/", "/translation/", "/outputs/", "/cv/", "/about/", "/contact/",
  ...["metric-integrity", "minirocket-domain-shift", "lite-dan", "eeg-evaluation", "transparent-eeg-emg-fusion", "control-utility"].map((s) => `/research/${s}/`)];
const dossiers = ["said", "daad", "maia", "emai", "eiffel", "bseisu", "stipendium", "fulbright"];
const routes = [...portfolioRoutes, ...dossiers.flatMap((d) => [`/${d}/`, `/${d}/cv.html`, `/${d}/evidence.html`])];
const widths = [320, 390, 768, 1280, 1440];

const results = { server: "dist/ via local static server", checks: [], axe: [], warnings: [] };
const fail = [];
const rec = (name, pass, detail = "") => { results.checks.push({ name, pass, detail }); if (!pass) fail.push(`${name} ${detail}`); };
const fontsBlocked = /fonts\.(googleapis|gstatic)\.com/;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const shots = process.env.SCREENSHOTS; if (shots) mkdirSync(shots, { recursive: true });
const internalLinks = new Set();

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  for (const r of routes) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error" && !/fonts\.(googleapis|gstatic)|net::ERR_|Failed to load resource/.test(m.text())) errors.push(m.text()); });
    await page.route(fontsBlocked, (route) => route.abort());
    await page.goto(base + r, { waitUntil: "load" });
    await page.waitForTimeout(250);
    const info = await page.evaluate(() => {
      const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => +h.tagName[1]);
      let skips = 0; for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) skips++;
      const unnamed = [...document.querySelectorAll("a,button")].filter((el) => !(el.textContent || "").trim() && !el.getAttribute("aria-label") && !el.getAttribute("title") && !el.querySelector("img[alt]:not([alt=''])")).length;
      const noAlt = [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length;
      return { overflow: document.documentElement.scrollWidth - window.innerWidth, h1: document.querySelectorAll("h1").length, skips, unnamed, noAlt, lang: document.documentElement.lang, links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")), vp: document.querySelector("meta[name=viewport]")?.content || "" };
    });
    const tag = `${r}@${w}`;
    rec(`no horizontal overflow ${tag}`, info.overflow <= 1, `overflow ${info.overflow}px`);
    rec(`one h1 ${tag}`, info.h1 === 1, `h1 count ${info.h1}`);
    rec(`no console errors ${tag}`, errors.length === 0, errors.join(" | ").slice(0, 200));
    rec(`images have alt ${tag}`, info.noAlt === 0, `${info.noAlt} without alt`);
    rec(`links/buttons have names ${tag}`, info.unnamed === 0, `${info.unnamed} unnamed`);
    rec(`lang set ${tag}`, !!info.lang);
    rec(`zoom not restricted ${tag}`, !/maximum-scale|user-scalable\s*=\s*no/i.test(info.vp), info.vp);
    if (info.skips) results.warnings.push(`heading level skips on ${tag}: ${info.skips}`);
    if (w === 1280) info.links.forEach((h) => { if (h && !/^(https?:|mailto:|tel:|#)/.test(h)) internalLinks.add(new URL(h, base + r).pathname); });
    if (shots && (w === 390 || w === 1440) && /^\/(research\/(lite-dan\/)?|said\/|cv\/|)$/.test(r) || (shots && (w === 390 || w === 1440) && ["/", "/systems/", "/surgintent/", "/translation/"].includes(r))) await page.screenshot({ path: path.join(shots, `${(r.replace(/\//g, "_") || "_home")}_${w}.png`), fullPage: true });
    if (w === 390 || w === 1280) {
      await page.addScriptTag({ content: axeSource });
      const ax = await page.evaluate(async () => { const out = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] }); return out.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })); });
      for (const v of ax) results.axe.push({ page: tag, ...v });
    }
    await page.close();
  }
  await ctx.close();
}

for (const p of internalLinks) { const res = await fetch(base + p); rec(`internal link resolves ${p}`, res.status === 200, `status ${res.status}`); }
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const page = await ctx.newPage();
  await page.route(fontsBlocked, (route) => route.abort());
  await page.goto(base + "/", { waitUntil: "load" });
  let invisible = 0, seen = 0;
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    const vis = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const s = getComputedStyle(e); return (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== "none" || e.matches(":focus-visible"); });
    if (vis === null) continue; seen++; if (!vis) invisible++;
  }
  rec("keyboard: focused elements show a focus indicator (first 14 tab stops)", seen > 5 && invisible === 0, `${invisible} of ${seen} without indicator`);
  await ctx.close();
  const m = await browser.newContext({ viewport: { width: 390, height: 800 } }); const mp = await m.newPage();
  await mp.route(fontsBlocked, (route) => route.abort());
  await mp.goto(base + "/", { waitUntil: "load" });
  const toggle = mp.locator("button[aria-expanded]").first();
  rec("mobile menu button exists with aria-expanded", (await toggle.count()) > 0);
  if (await toggle.count()) { await toggle.focus(); await mp.keyboard.press("Enter"); const ex = await toggle.getAttribute("aria-expanded"); rec("mobile menu opens with the keyboard", ex === "true", `aria-expanded=${ex}`); }
  await m.close();
}
await browser.close(); server.close();

const serious = results.axe.filter((v) => v.impact === "serious" || v.impact === "critical");
rec("axe: no serious or critical violations", serious.length === 0, serious.map((v) => `${v.id}@${v.page}`).slice(0, 12).join(", "));
if (process.env.REPORT) writeFileSync(process.env.REPORT, JSON.stringify(results, null, 1));
const total = results.checks.length;
console.log(`browser-checks: ${total - fail.length}/${total} passed; axe findings ${results.axe.length} (${serious.length} serious/critical); warnings ${results.warnings.length}`);
if (fail.length) { fail.slice(0, 40).forEach((f) => console.error(" FAIL:", f)); process.exit(1); }
