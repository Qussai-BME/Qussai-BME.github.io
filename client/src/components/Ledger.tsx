import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { researchProjects } from "@/content/portfolio";
import { programmeStats, studies, type Resource, type ResourceState } from "@/content/programme";
import { StatusTag } from "@/components/StatusTag";

const stateLabel: Record<ResourceState, string> = { current: "Current", historical: "Historical", superseded: "Superseded", upstream: "Upstream data" };

export function ResourceChip({ resource }: { resource: Resource }) {
  return (
    <a className={`resource-chip resource-chip--${resource.state}`} href={resource.href} target="_blank" rel="noreferrer">
      <span>{resource.label}</span>
      <small>{[resource.version, resource.doi ? `doi:${resource.doi}` : stateLabel[resource.state]].filter(Boolean).join(" · ")}{resource.state === "historical" || resource.state === "superseded" ? ` · ${stateLabel[resource.state]}` : ""}</small>
      <ArrowUpRight size={13} />
    </a>
  );
}

export function StatStrip() {
  return (
    <section className="stat-strip" aria-label="The programme in figures">
      {programmeStats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span><small>{s.note}</small></div>)}
    </section>
  );
}

/** One row per study: data, protocol, repository, archives and status. Rendered from the registry mirror. */
export function EvidenceLedger() {
  return (
    <div className="ledger-scroll">
      <table className="evidence-ledger">
        <caption>The six studies, their repositories and their persistent identifiers</caption>
        <thead><tr><th scope="col">Study</th><th scope="col">Data and protocol</th><th scope="col">Repository and archives</th><th scope="col">Status</th></tr></thead>
        <tbody>
          {studies.map((s) => {
            const project = researchProjects.find((p) => p.slug === s.slug);
            return (
              <tr key={s.id}>
                <th scope="row"><span>{s.id}</span><Link href={`/research/${s.slug}`}>{s.short}</Link></th>
                <td><b>{s.data}</b><p>{s.participants}</p><p>{s.protocol}</p></td>
                <td><a className="resource-chip resource-chip--repo" href={s.repository} target="_blank" rel="noreferrer"><span>GitHub repository</span><small>{s.repository.replace("https://github.com/", "")}</small><ArrowUpRight size={13} /></a>{s.resources.filter((r) => r.state !== "upstream").map((r) => <ResourceChip key={r.href} resource={r} />)}</td>
                <td>{project && <StatusTag status={project.status} />}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
