// Content, metadata and consistency checks. Run after `npm run build`.
// Exits non-zero on any failure so CI cannot pass with a broken or inconsistent release.
import { build } from "esbuild";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const fails = [];
let passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else fails.push(msg); };
const read = (p) => readFileSync(p, "utf8");
const walk = (d) => readdirSync(d).flatMap((f) => { const p = path.join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

async function load(entry) {
  const out = await build({ entryPoints: [path.join(root, entry)], bundle: true, write: false, format: "esm", platform: "node", logLevel: "error" });
  return import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
}
const routes = await load("client/src/content/routes.ts");
const site = await load("client/src/content/portfolio.ts");

// 1. Every route has static HTML with unique metadata.
const titles = new Set(), descs = new Set();
for (const r of routes.routeMeta) {
  const f = r.path === "/" ? path.join(dist, "index.html") : path.join(dist, r.path, "index.html");
  ok(existsSync(f), `missing prerendered page for ${r.path}`);
  if (!existsSync(f)) continue;
  const h = read(f);
  const t = (h.match(/<title>(.*?)<\/title>/) || [])[1] || "";
  const d = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  ok(t.length > 5 && t.length <= 110, `${r.path}: title length ${t.length}`);
  ok(d.length >= 60 && d.length <= 200, `${r.path}: description length ${d.length}`);
  ok(!titles.has(t), `${r.path}: duplicate title`); titles.add(t);
  ok(!descs.has(d), `${r.path}: duplicate description`); descs.add(d);
  ok(h.includes(`rel="canonical" href="${routes.canonicalFor(r.path)}"`), `${r.path}: canonical missing or wrong`);
  ok(!/maximum-scale|user-scalable\s*=\s*no/i.test(h), `${r.path}: zoom is restricted by the viewport tag`);
}
// 2. Sitemap, robots, 404.
const sm = read(path.join(dist, "sitemap.xml"));
for (const r of routes.routeMeta) ok(sm.includes(`<loc>${routes.canonicalFor(r.path)}</loc>`), `sitemap missing ${r.path}`);
ok(!/said\/|daad\/|maia\/|emai\/|eiffel\/|bseisu\/|stipendium\/|fulbright\//.test(sm), "scholarship pages must not be in the sitemap");
ok(/Sitemap: https:\/\/qussai-bme\.github\.io\/sitemap\.xml/.test(read(path.join(dist, "robots.txt"))), "robots.txt lacks sitemap line");
ok(/noindex/.test(read(path.join(dist, "404.html"))), "404.html should be noindex");

// 3. Stylesheet completeness: every class selector written in index.css must reach the build.
//    (Guards against a malformed rule silently dropping the rest of the stylesheet.)
const css = read(path.join(root, "client/src/index.css")).replace(/\/\*[\s\S]*?\*\//g, "");
const builtCss = readdirSync(path.join(dist, "assets")).filter((f) => f.endsWith(".css")).map((f) => read(path.join(dist, "assets", f))).join("");
const classes = [...new Set([...css.matchAll(/\.([a-zA-Z][\w-]{3,})/g)].map((m) => m[1]))];
const missing = classes.filter((c) => !builtCss.includes("." + c));
ok(missing.length === 0, `stylesheet rules missing from build: ${missing.slice(0, 8).join(", ")}`);
ok(/prefers-reduced-motion/.test(builtCss), "built stylesheet has no prefers-reduced-motion rule");

// 4. Scholarship pages: official links, verification date, noindex.
const status = JSON.parse(read(path.join(root, "scholarships/status.json")));
const dossiers = readdirSync(path.join(root, "client/public")).filter((d) => existsSync(path.join(root, "client/public", d, "evidence.html")));
for (const d of dossiers) {
  ok(!!status.programmes[d], `${d}: no entry in scholarships/status.json`);
  const p = status.programmes[d]; if (!p) continue;
  const ev = read(path.join(root, "client/public", d, "evidence.html"));
  for (const f of ["index.html", "cv.html", "evidence.html"]) {
    const h = read(path.join(root, "client/public", d, f));
    ok(/<meta name="robots" content="noindex/.test(h), `${d}/${f}: missing noindex`);
    ok(!/maximum-scale|user-scalable\s*=\s*no/i.test(h), `${d}/${f}: zoom restricted`);
    ok(!/Updated September 2026/.test(h), `${d}/${f}: stale update date`);
  }
  ok(p.sources.length > 0, `${d}: no official source`);
  for (const s of p.sources) ok(ev.includes(`href="${s.url}"`), `${d}: source link missing on evidence page: ${s.url}`);
  ok(ev.includes("Last verified"), `${d}: no verification date on evidence page`);
}
for (const d of status.notDeployed.programmes) ok(!existsSync(path.join(root, "client/public", d)), `${d}: archived page is still deployed`);

// 5. Portfolio data integrity.
const rp = site.researchProjects;
const slugs = new Set(); const nexts = new Set();
const allowed = new Set(Object.keys(site.statusMeta));
for (const p of rp) {
  ok(!slugs.has(p.slug), `duplicate slug ${p.slug}`); slugs.add(p.slug);
  ok(allowed.has(p.status), `${p.slug}: unknown status ${p.status}`);
  for (const k of ["question", "background", "method", "evaluation", "observation", "interpretation", "limitation", "next"]) ok(typeof p[k] === "string" && p[k].length > 20, `${p.slug}: empty field ${k}`);
  ok(!nexts.has(p.next), `${p.slug}: duplicate next-step text`); nexts.add(p.next);
  ok(!/historical\//i.test(JSON.stringify(p)), `${p.slug}: refers to historical artefacts`);
  for (const l of p.publicLinks || []) ok(/^https:\/\/[^\s]+$/.test(l.href), `${p.slug}: malformed link ${l.href}`);
  ok(!/\b(first (to|study|simultaneous|systematic|benchmark|evaluation|explicit|time)|first-ever|novel|unprecedented|state[- ]of[- ]the[- ]art)\b/i.test(p.background + p.interpretation + p.method + p.observation + p.question), `${p.slug}: unsupported novelty wording`);
}
ok(existsSync(path.join(root, "client/public", site.profile.cvDownload)), "CV download file missing");
const cv = readFileSync(path.join(root, "client/public", site.profile.cvDownload));
ok((cv.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length <= 2, "public CV exceeds two pages");

// 6. Hygiene: secrets, local paths, package manager, licence.
const pkg = JSON.parse(read(path.join(root, "package.json")));
ok(!pkg.packageManager && !pkg.pnpm, "package.json still carries pnpm configuration");
ok(existsSync(path.join(root, "package-lock.json")), "package-lock.json missing");
ok(pkg.license === "UNLICENSED" && existsSync(path.join(root, "LICENSE")), "licence declaration and LICENSE file disagree");
const secret = /(ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[baprs]-[A-Za-z0-9-]{10,})/;
for (const f of walk(root).filter((f) => !/node_modules|[\\/]dist[\\/]|[\\/]verification[\\/]|package-lock|\.pdf$|\.png$|\.jpe?g$|\.webp$|\.woff2?$|\.zip$/.test(f))) {
  const t = read(f);
  ok(!secret.test(t), `possible secret in ${path.relative(root, f)}`);
  ok(!/\/home\/claude|C:\\Users\\/.test(t) || /check-site\.mjs$/.test(f), `local path in ${path.relative(root, f)}`);
}
ok(!existsSync(path.join(root, ".env")), ".env present in release");
for (const f of walk(dist).filter((f) => /\.html$/.test(f))) ok(!/error\.stack|componentStack/.test(read(f)), `stack trace rendering in ${path.relative(root, f)}`);

// ---- Release 1.3.0: programme registry mirror ----
{
  const prog = readFileSync(path.join(root, "client/src/content/programme.ts"), "utf8");
  const dois = ["21940345","23136515","22768799","24834663","24835790","24834683","24835533","24759804","24833226","24761201","24850757"];
  for (const d of dois) ok(prog.includes(`10.5281/zenodo.${d}`), `programme.ts lists current DOI ${d}`);
  ok(/state: "superseded"/.test(prog) && prog.includes("21940501"), "superseded P2 v1.0.0 archive is labelled superseded");
  for (const r of ["sEMG-Zero-Calibration-LOSO-Benchmark","MiniROCKET-sEMG-CrossSubject-DomainAdaptation","LiteDAN-cross-subject-sEMG","P4-OpenBMI-Research","P5-Jeong2020-EEG-EMG-Research","P6-EEGMMIDB-Research","Human-Motor-Intelligence-Programme"]) ok(prog.includes(`github.com/Qussai-BME/${r}`), `programme.ts links repository ${r}`);
  const portfolio = readFileSync(path.join(root, "client/src/content/portfolio.ts"), "utf8");
  ok(!/Human-Motor-Intelligence"/.test(portfolio.replace(/Earlier repository \(historical\)[^}]*/, "")), "no research record links the predecessor HMI repository as current");
}

// ---- Release 2.0.0: claim guards, authorship and image register ----
{
  const srcFiles = [...walk(path.join(root, "client/src")).filter((f) => /\.(ts|tsx)$/.test(f)), path.join(root, "scripts/build-cv.py")];
  const all = srcFiles.map((f) => [f, read(f)]);
  const banned = [/full mark/i, /\bC1\b/, /state[- ]of[- ]the[- ]art/i, /first[- ]ever/i, /groundbreaking|revolutionary|world[- ]class|cutting[- ]edge|game[- ]chang/i, /\bdelve\b|tapestry|seamless(ly)?\b|\bleverag(e|ing)\b/i, /people in the data/i, /unique (people|participants)/i, /Ethics (approval|committee) (has )?(approved|granted)/i];
  for (const [f, t] of all) for (const re of banned) if (!(/state/.test(re.source) && /(portfolio\.ts|About\.tsx)$/.test(f))) ok(!re.test(t.replace(/Participant records, not a count of unique people/, "")), `${path.relative(root, f)}: banned wording ${re}`);
  const byOrder = Object.fromEntries(site.researchProjects.map((p) => [p.order, p]));
  for (const o of ["01", "02", "03"]) ok(/Darwich/.test(byOrder[o].authors), `${o}: co-author missing from author list`);
  for (const o of ["04", "05", "06"]) {
    ok(byOrder[o].authors === "Qussai Adlbi", `${o}: author list must be the sole author`);
    ok(!/Darwich|supervis/i.test(JSON.stringify({ ...byOrder[o], statusBreakdown: undefined })), `${o}: mentions supervision or the co-author`);
  }
  const assets = await load("client/src/content/assets.ts");
  for (const im of Object.values(assets.images)) {
    ok(existsSync(path.join(root, "client/public", im.src)), `image file missing: ${im.src}`);
    ok(im.alt.length > 30 && im.notShown.length > 20 && im.caption.length > 20, `${im.id}: alt, caption or 'not shown' text too thin`);
    ok(statSync(path.join(root, "client/public", im.src)).size < 150 * 1024, `${im.id}: image over 150 KB`);
  }
  const cvText = readFileSync(path.join(root, "client/public", site.profile.cvDownload)).toString("latin1");
  ok(!/Sensor Technologies[^)]*full mark/i.test(cvText), "CV carries an unofficial grade wording");
}

// ---- Claim guards required by the master specification (section 14) ----
{
  const texts = [...walk(path.join(root, "client/src")).filter((f) => /\.(ts|tsx)$/.test(f)), path.join(root, "scripts/build-cv.py")].map((f) => [path.relative(root, f), read(f)]);
  const negated = (t, i) => {
    const before = t.slice(Math.max(0, i - 220), i);
    if (/(doesNotShow|forbiddenClaims|statusMeta|ClaimStatus)/.test(before) && !/\n\s*\n/.test(before.slice(-30))) return true;
    return /\b(no|not|never|without|nor|neither|none|nothing|isn't|aren't|does not|do not|cannot|claims? no)\b[^.]{0,80}$/i.test(before.slice(-110));
  };
  const rules = [
    [/\b(peer[- ]reviewed|accepted for publication)\b/gi, "a paper must not be called peer-reviewed or accepted"],
    [/\b(online|real[- ]time) (BCI|decoding|control|system)\b/gi, "P6 is an offline replay, not online or real-time"],
    [/\bdigital twin\b/gi, "the Hardware Twin is an assumption-based model, not a calibrated digital twin"],
    [/\bhardware[- ]in[- ]the[- ]loop\b/gi, "no hardware-in-the-loop claim"],
    [/\b(2\.90|99 credit hours?)\b/gi, "the old GPA must not appear"],
    [/\b(I am|I'm) (the |a )?(founder|director|head|principal investigator)\b|\bfounded ANIL\b|\bANIL's (founder|director)\b/gi, "the author did not found or run ANIL"],
    [/\b(subtotal|full) cholecystectomy\b/gi, "the scope is a bounded segment, not full or subtotal cholecystectomy"],
    [/\b(trained agent|adaptive coach|learned agent)\b[^.]{0,40}\b(is|are) (built|complete|finished|validated|working)\b/gi, "the agent and the coach are not built"],
  ];
  for (const [f, t] of texts) for (const [re, why] of rules) for (const m of t.matchAll(re)) ok(negated(t, m.index), `${f}: ${why} ("${m[0]}")`);
  // A paper is "published" only if a record says so: the word may not appear in a paper's own text fields.
  for (const pr of site.researchProjects) {
    const own = JSON.stringify({ ...pr, forbiddenClaims: undefined, doesNotShow: undefined });
    ok(!/\bpublished (paper|article|manuscript|in)\b/i.test(own), `${pr.order}: describes the paper as published`);
    ok(!["PUBLISHED"].includes(pr.status), `${pr.order}: status PUBLISHED needs a publication record`);
  }
  const p2 = JSON.stringify(site.researchProjects.find((p) => p.order === "02"));
  ok(!/zero[- ]calibration/i.test(p2.replace(/not (a )?(strict )?zero[- ]calibration|no zero[- ]calibration|is not[^"]{0,40}zero[- ]calibration/gi, "")), "P2 must not be described as zero-calibration");
  for (const o of ["04", "05", "06"]) ok(site.researchProjects.find((p) => p.order === o).status !== "MANUSCRIPT_SUBMITTED", `${o} must not be marked submitted`);
}

// ---- Agreement with the programme registry (reference/hmi-registry-2.0.0) ----
{
  const reg = JSON.parse(readFileSync(path.join(root, "reference/hmi-registry-2.0.0/papers.json"), "utf8"));
  const outs = JSON.parse(readFileSync(path.join(root, "reference/hmi-registry-2.0.0/outputs.json"), "utf8")).records;
  const norm = (t) => t.replace(/^P\d\s+[\u2014-]\s+/, "").trim();
  const byOrder = Object.fromEntries(site.researchProjects.map((p) => [p.order, p]));
  // Titles of P1 to P3 and P6 must equal the registry. P4 and P5: the registry still carries the older repository titles; the site shows the final manuscripts (see OPEN_ITEMS).
  for (const id of ["P1", "P2", "P3", "P6"]) ok(byOrder["0" + id[1]].title === norm(reg.papers.find((p) => p.id === id).title), `${id}: title differs from the registry`);
  const siteDois = new Set(site.researchProjects.flatMap((p) => p.archives.map((a) => a.doi.replace("10.5281/zenodo.", ""))));
  for (const r of outs) { const n = r.doi.replace("10.5281/zenodo.", ""); if (r.paper !== "HMI") ok(siteDois.has(n), `registry DOI ${n} (${r.paper}) missing from the site`); }
  const regCurrent = outs.filter((r) => r.paper !== "HMI" && !/historical|superseded/.test(r.type)).length;
  const siteCurrent = site.researchProjects.flatMap((p) => p.archives).filter((a) => a.state === "current" && a.access !== "not_in_registry").length;
  ok(regCurrent === siteCurrent, `current archive records: registry ${regCurrent}, site ${siteCurrent}`);
  const stat = (await load("client/src/content/programme.ts")).programmeStats.find((s) => /archive/.test(s.label));
  ok(stat && Number(stat.value) === regCurrent, `stat strip says ${stat && stat.value}, registry says ${regCurrent}`);
  for (const o of ["04", "05"]) ok(byOrder[o].status === "MANUSCRIPT_GATE_OPEN", `${o}: final submission checks are open, status must say so`);
  for (const o of ["04", "05"]) ok(byOrder[o].archives.some((a) => a.access === "draft_unconfirmed"), `${o}: derived-data record must be flagged as unconfirmed`);
  ok(!/zero-calibration/i.test(JSON.stringify({ ...byOrder["06"], forbiddenClaims: undefined, allowedClaims: undefined }).replace(/not[^"]{0,40}zero-calibration/gi, "")), "P6 must not be described as zero-calibration");
}

console.log(`check-site: ${passes} passed, ${fails.length} failed`);
if (fails.length) { fails.forEach((f) => console.error(" FAIL:", f)); process.exit(1); }
