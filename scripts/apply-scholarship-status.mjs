// Applies scholarships/status.json to the static scholarship pages (idempotent).
// Run after editing the JSON: node scripts/apply-scholarship-status.mjs
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const data = JSON.parse(readFileSync(path.join(root, "scholarships/status.json"), "utf8"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const fmt = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${months[m - 1]} ${y}`; };

for (const [id, p] of Object.entries(data.programmes)) {
  const verified = fmt(p.verifiedOn || data.verifiedOn);
  const read = (f) => readFileSync(path.join(root, "client/public", id, f), "utf8");
  const write = (f, c) => writeFileSync(path.join(root, "client/public", id, f), c);
  const fix = (html) => {
    if (!html.includes('name="robots"')) html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="robots" content="noindex">');
    html = html.replace(/Updated September 2026/, `Programme status verified ${verified}`);
    html = html.replace(/Programme status verified [^&<]*/, `Programme status verified ${verified} `);
    return html;
  };
  let idx = fix(read("index.html"));
  const route = `<p><strong>Status:</strong> ${esc(p.status)}. <strong>Deadline:</strong> ${esc(p.deadline)}</p><p>Last verified ${verified}. <a href="evidence.html">Sources and conditions</a></p>`;
  const statusBlock = /<p><strong>Status:<\/strong>[\s\S]*?Sources and conditions<\/a><\/p>/;
  idx = statusBlock.test(idx) ? idx.replace(statusBlock, route) : idx.replace(/<p><strong>Timeline:<\/strong>[\s\S]*?<\/p>/, route);
  write("index.html", idx);
  let ev = fix(read("evidence.html"));
  const refs = p.sources.map((s) => `<li><a href="${s.url}" rel="noopener">${esc(s.label)}</a></li>`).join("");
  ev = ev.replace(/<h2>Official sources<\/h2><ul class="refs">[\s\S]*?<\/ul>/, `<h2>Official sources</h2><ul class="refs">${refs}</ul>`);
  const facts = p.facts.map((f) => `<li>${esc(f)}</li>`).join("");
  const unver = p.unverified.map((f) => `<li>${esc(f)}</li>`).join("");
  const card = `<aside class="side"><div class="card"><h3>Programme status</h3><p><strong>${esc(p.status)}</strong></p><p><strong>Deadline:</strong> ${esc(p.deadline)}</p><p>Last verified ${verified}.</p></div><div class="card"><h3>Conditions</h3><ul class="list">${facts}</ul></div><div class="card"><h3>Not verified</h3><ul class="list">${unver}</ul></div></aside>`;
  ev = ev.replace(/<aside class="side">[\s\S]*?<\/aside>/, card);
  write("evidence.html", ev);
  write("cv.html", fix(read("cv.html")));
}
console.log("applied status to", Object.keys(data.programmes).join(", "));
