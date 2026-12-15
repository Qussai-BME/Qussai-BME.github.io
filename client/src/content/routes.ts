/**
 * Route metadata: single source of truth for page titles and descriptions.
 * It is read by the SEO component at runtime and by scripts/prerender.mjs at
 * build time, so the static HTML and the client-rendered page cannot diverge.
 */
import { researchProjects } from "./portfolio";

export const SITE_URL = "https://qussai-bme.github.io";
export const SITE_NAME = "Qussai Adlbi | Biomedical Engineering Researcher";
export const OG_IMAGE = `${SITE_URL}/images/og-cover.png`;

export type RouteMeta = { path: string; title: string; description: string };

function clip(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

const staticRoutes: RouteMeta[] = [
  { path: "/", title: SITE_NAME, description: "Biomedical engineering student and researcher at ANIL, studying how reliably intended movement can be decoded from sEMG and EEG for people a model has never seen." },
  { path: "/research", title: "Research Programmes", description: "Programme I, Human Motor Intelligence: six independent studies on cross-subject sEMG and EEG decoding, from metric integrity to simulated control." },
  { path: "/surgintent", title: "SurgIntent", description: "Programme II: a virtual-reality training platform for one bounded segment of robot-assisted cholecystectomy, with five levels, a learned agent and an adaptive coach. What exists, what does not." },
  { path: "/systems", title: "Research Systems", description: "BioSignal-FM, MyoAdapt, MyoControl and MyoSim: the open research software behind Programme I, Reliable Biosignal Decoding." },
  { path: "/translation", title: "From Research to Systems", description: "How the research became tools and experiments: open software, a muscle-tension device, a simulator and a VR platform, each with what was built, what is shown and what is not." },
  { path: "/outputs", title: "Evidence & Outputs", description: "Manuscripts, released research software, archives and work in progress, listed by kind and each at the stage it has really reached." },
  { path: "/cv", title: "Academic CV", description: "Academic curriculum vitae of Qussai Adlbi: education, research programmes, engineering projects and open research software." },
  { path: "/about", title: "Academic Path", description: "My path, the lab I work in, how I work, my methods, and where the research could go." },
  { path: "/contact", title: "Contact", description: "Contact for graduate study, research collaboration and questions about the work." },
];

export const routeMeta: RouteMeta[] = [
  ...staticRoutes,
  ...researchProjects.map((p) => ({
    path: `/research/${p.slug}`,
    title: `Paper ${Number(p.order)}: ${p.shortTitle}`,
    description: clip(p.question),
  })),
];

export function metaFor(path: string): RouteMeta | undefined {
  return routeMeta.find((r) => r.path === path);
}

/** Canonical URL: trailing slash for every route except the root, matching static hosting. */
export function canonicalFor(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}/`;
}
