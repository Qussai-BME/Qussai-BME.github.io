// Writes build/content.json from client/src/content/portfolio.ts so that the CV generator and the review copy read the same source as the site.
import { build } from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const out = await build({ entryPoints: [path.join(root, "client/src/content/portfolio.ts")], bundle: true, write: false, format: "esm", platform: "node", logLevel: "error" });
const mod = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
const pick = ({ profile, profiles, lab, education, technicalCategories, engineeringProjects, researchProjects, statusMeta, softwareResources, programmes }) =>
  ({ profile, profiles, lab, education, technicalCategories, engineeringProjects, researchProjects: researchProjects.map(({ order, slug, title, status, authors }) => ({ order, slug, title, status, authors })), statusMeta, softwareResources: softwareResources.map(({ id, title, version, role, status, links }) => ({ id, title, version, role, status, links })), programmes: { one: { title: programmes.one.title, status: programmes.one.status }, two: { title: programmes.two.title, status: programmes.two.status, summary: programmes.two.summary, boundary: programmes.two.boundary } } });
mkdirSync(path.join(root, "build"), { recursive: true });
writeFileSync(path.join(root, "build/content.json"), JSON.stringify(pick(mod), null, 2));
console.log("content.json written");
