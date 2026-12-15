// Post-build step: writes route-specific static HTML (title, description, canonical,
// social metadata and a no-JavaScript summary), sitemap.xml and robots.txt into dist/.
// Hosting target: GitHub Pages user site, served from the domain root.
import { build } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
if (!existsSync(path.join(dist, "index.html"))) throw new Error("dist/index.html not found; run vite build first.");

const bundled = await build({
  entryPoints: [path.join(root, "client/src/content/routes.ts")],
  bundle: true, write: false, format: "esm", platform: "node", logLevel: "error",
});
const mod = await import("data:text/javascript;base64," + Buffer.from(bundled.outputFiles[0].text).toString("base64"));
const { routeMeta, canonicalFor, SITE_URL, SITE_NAME } = mod;

const template = readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const setTag = (html, re, tag) => (re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n  </head>`));

function render(r) {
  const title = r.title === SITE_NAME ? r.title : `${r.title} — Qussai Adlbi`;
  const url = canonicalFor(r.path);
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(r.description)}" />`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(r.description)}" />`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  const nav = routeMeta.filter((x) => !x.path.startsWith("/research/") && x.path !== r.path)
    .map((x) => `<li><a href="${x.path === "/" ? "/" : x.path + "/"}">${esc(x.title === SITE_NAME ? "Home" : x.title)}</a></li>`).join("");
  const noscript = `<noscript><main style="max-width:46rem;margin:3rem auto;padding:0 1.25rem;font-family:Georgia,serif;line-height:1.6"><h1>${esc(r.title)}</h1><p>${esc(r.description)}</p><p>This site uses JavaScript for navigation. Core pages:</p><ul>${nav}</ul></main></noscript>`;
  return html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscript}`);
}

for (const r of routeMeta) {
  const out = r.path === "/" ? path.join(dist, "index.html") : path.join(dist, r.path, "index.html");
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, render(r));
}

const stamp = process.env.SOURCE_DATE_EPOCH ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000) : new Date();
const lastmod = stamp.toISOString().slice(0, 10);
writeFileSync(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routeMeta.map((r) => `  <url><loc>${canonicalFor(r.path)}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n") + `\n</urlset>\n`);
writeFileSync(path.join(dist, "robots.txt"),
  `# Indexing policy: the portfolio routes listed in sitemap.xml are public and indexable.\n# Programme-specific scholarship pages are shared by direct link only. They carry a\n# noindex meta tag and are deliberately NOT blocked here, so crawlers can read that tag.\n# Neither noindex nor an unlinked URL is access control.\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`prerendered ${routeMeta.length} routes, sitemap.xml and robots.txt (lastmod ${lastmod})`);
