import { ArrowUpRight, BookOpen, Code2, FileText } from "lucide-react";
import { Link } from "wouter";
import { RouteAxis } from "@/components/RouteAxis";
import { humanMotorIntelligence, researchProjects, softwareResources } from "@/content/portfolio";
import { StatusTag } from "@/components/StatusTag";
import { SEO } from "@/components/SEO";

const ACCESS = { listed: "Listed in the registry", draft_unconfirmed: "Public access unconfirmed", not_in_registry: "Not yet in the registry" } as const;
const papers = researchProjects.filter((p) => p.status !== "RESEARCH_IN_PROGRESS");
const current = papers.flatMap((p) => p.archives.filter((a) => a.state === "current" && a.access !== "not_in_registry")).length;
const PLATFORMS = ["myocontrol", "myoadapt", "myosim", "biosignal-fm"];

export default function Outputs() {
  return <><SEO path="/outputs" />
    <section className="page-hero"><p className="section-kicker-v3">Research outputs</p><h1>Everything I have made, <em>by what it is.</em></h1><p>A register, not a showcase. Publications, manuscripts, archives and software are listed apart, with the basis of every status, so that nothing looks more finished than it is.</p></section>
    <RouteAxis context="OUTPUTS" stages={[{ label: "Sort", detail: "keep the kinds of evidence apart" }, { label: "Read", detail: "open the record and its limits" }, { label: "Follow", detail: "see the next research step" }]} />
    <section className="outputs-register">
      <article className="register-section"><header className="register-heading"><BookOpen size={20} /><div><span>01 · JOURNAL PUBLICATIONS</span><h2>None yet.</h2></div></header><div className="register-record register-record--notice"><div className="record-meta"><span>Publication record</span><b>None listed</b></div><div><p>No article has appeared in a journal. A software or data DOI is an archive record and is never counted as a publication.</p></div></div></article>

      <article className="register-section"><header className="register-heading"><FileText size={20} /><div><span>02 · MANUSCRIPTS</span><h2>Six manuscripts, at their real stages.</h2></div></header><div>{papers.map((p) => <div className="register-record" key={p.slug}><div className="record-meta"><span>Paper {Number(p.order)}</span><StatusTag status={p.status} /></div><div><h3>{p.title}</h3><p className="register-authors">{p.authors}</p><p>{p.statusBasis}</p><Link href={`/research/${p.slug}`}>Question, protocol, results and limits <ArrowUpRight size={14} /></Link></div></div>)}</div></article>

      <article className="register-section"><header className="register-heading"><Code2 size={20} /><div><span>03 · ARCHIVE RECORDS</span><h2>Where each study's code and data are archived.</h2></div></header>
        <div><p className="register-lead">The programme registry (v2.0.0, 4 December 2026) marks {current} Zenodo records as current and the rest as historical. I have not opened any of them from the build environment, and a DOI says nothing about whether a manuscript was accepted.</p>
        <div className="archive-table" role="table" aria-label="Archive records">
          <div role="row" className="archive-row archive-row--head"><span role="columnheader">Study</span><span role="columnheader">Record</span><span role="columnheader">State</span></div>
          {papers.flatMap((p) => p.archives.map((a) => <div role="row" className={`archive-row${a.state === "historical" ? " is-historical" : ""}`} key={a.doi}><span role="cell">Paper {Number(p.order)}</span><span role="cell"><a href={`https://doi.org/${a.doi}`} target="_blank" rel="noreferrer">{a.doi} <ArrowUpRight size={12} /></a> {a.label}{a.version ? `, v${a.version}` : ""}</span><span role="cell">{a.state === "historical" ? "Historical" : "Current"} · {ACCESS[a.access]}{a.note ? `. ${a.note}` : ""}</span></div>))}
          <div role="row" className="archive-row"><span role="cell">Registry</span><span role="cell"><a href="https://doi.org/10.5281/zenodo.24850757" target="_blank" rel="noreferrer">10.5281/zenodo.24850757 <ArrowUpRight size={12} /></a> Programme registry v2.0.0</span><span role="cell">Current · named in the public repository, not in the registry's own list</span></div>
          <div role="row" className="archive-row is-historical"><span role="cell">Registry</span><span role="cell"><a href="https://doi.org/10.5281/zenodo.23406267" target="_blank" rel="noreferrer">10.5281/zenodo.23406267 <ArrowUpRight size={12} /></a> Earlier repository, v1.2.0</span><span role="cell">Historical · kept as a record</span></div>
        </div></div>
      </article>

      <article className="register-section"><header className="register-heading"><Code2 size={20} /><div><span>04 · RESEARCH SOFTWARE</span><h2>Four platforms, released as research software.</h2></div></header><div><div>{PLATFORMS.map((id) => { const r = softwareResources.find((x) => x.id === id)!; return <div className="register-record" key={id}><div className="record-meta"><StatusTag status={r.status} /></div><div><h3>{r.title}{"version" in r && r.version ? ` ${r.version}` : ""}</h3><div className="register-links">{r.links.map((l) => <a href={l.href} target="_blank" rel="noreferrer" key={l.href}>{l.label} <ArrowUpRight size={13} /></a>)}</div></div></div>; })}<div className="register-record"><div className="record-meta"><StatusTag status={humanMotorIntelligence.status} /></div><div><h3>Programme registry v2.0.0</h3><div className="register-links">{humanMotorIntelligence.links.slice(0, 2).map((l) => <a href={l.href} target="_blank" rel="noreferrer" key={l.href}>{l.label} <ArrowUpRight size={13} /></a>)}</div></div></div></div><p className="register-lead">What each platform does and does not claim is on the <Link href="/systems">Systems page</Link>.</p></div></article>

      <article className="register-section"><header className="register-heading"><FileText size={20} /><div><span>05 · IN PROGRESS</span><h2>One project, at the planning stage.</h2></div></header><div className="register-record"><div className="record-meta"><StatusTag status="RESEARCH_IN_PROGRESS" /></div><div><h3>Surgical Training Using Virtual Reality</h3><p>Graduation project, first part of SurgIntent (Programme II). No result is claimed.</p><Link href="/surgintent">Read the plan <ArrowUpRight size={14} /></Link></div></div></article>
    </section>
  </>;
}
