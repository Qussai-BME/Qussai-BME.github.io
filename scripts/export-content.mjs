// Exports the public CV data from the same TypeScript registry used by the website.
// This keeps the standalone PDF aligned with the live CV page and project records.
import { build } from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const entry = path.join(root, "client/src/content/portfolio.ts");
const out = await build({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  logLevel: "error",
});

const mod = await import(
  "data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64")
);

const pick = ({
  profile,
  profiles,
  lab,
  education,
  technicalCategories,
  engineeringProjects,
  researchProjects,
  statusMeta,
  softwareResources,
  programmes,
}) => ({
  profile,
  profiles,
  lab,
  education,
  technicalCategories,
  engineeringProjects,
  researchProjects: researchProjects.map(
    ({ order, slug, shortTitle, title, status, authors, track }) => ({
      order,
      slug,
      shortTitle,
      title,
      status,
      authors,
      track,
    }),
  ),
  statusMeta,
  softwareResources: softwareResources.map(
    ({ id, title, version, role, status, links }) => ({
      id,
      title,
      version,
      role,
      status,
      links,
    }),
  ),
  programmes: {
    one: {
      title: programmes.one.title,
      subtitle: programmes.one.subtitle,
      status: programmes.one.status,
      description: programmes.one.description,
      boundary: programmes.one.boundary,
    },
    two: {
      title: programmes.two.title,
      subtitle: programmes.two.subtitle,
      status: programmes.two.status,
      summary: programmes.two.summary,
      boundary: programmes.two.boundary,
    },
  },
});

const output = path.join(root, "build/content.json");
mkdirSync(path.dirname(output), { recursive: true });
writeFileSync(output, JSON.stringify(pick(mod), null, 2), "utf-8");
console.log(`CV content exported to ${output}`);
