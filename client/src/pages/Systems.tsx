import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { humanMotorIntelligence, softwareResources } from "@/content/portfolio";
import { images, systemNotes } from "@/content/assets";
import { StatusTag } from "@/components/StatusTag";
import { MyoSimArchitecture, SystemsMapDiagram } from "@/components/Diagrams";
import { SEO } from "@/components/SEO";
import { JsonLd, softwareSchema } from "@/components/JsonLd";

const PLATFORMS = ["myocontrol", "myoadapt", "myosim", "biosignal-fm"] as const;

export default function Systems() {
  return <><SEO path="/systems" />
    <section className="page-hero"><p className="section-kicker-v3">Research infrastructure</p><h1>The software I built to run <em>my own experiments.</em></h1><p>Four platforms, each of which runs on its own, cover inspection, adaptation, simulation and representation learning for Programme I. They are research software. They are not products and have no clinical use. Every screenshot below is from the running app and is captioned with what it does not show.</p></section>

    <section className="systems-map-section"><SystemsMapDiagram /></section>

    <section className="system-stack">
      {PLATFORMS.map((id) => {
        const resource = softwareResources.find((r) => r.id === id)!;
        const note = systemNotes[id];
        return (
          <article className="system-block" id={id} key={id}>
            <JsonLd data={softwareSchema({ name: resource.title, description: resource.description, codeRepository: resource.links.find((l) => l.kind === "repository")?.href })} />
            <header>
              <div className="system-title"><h2>{resource.title}{"version" in resource && resource.version ? <small>{resource.version}</small> : null}</h2><StatusTag status={resource.status} /></div>
              <p className="system-role">{resource.role}</p>
            </header>
            <div className="system-text">
              <p>{note.does}</p>
              <p className="system-limit"><b>Not claimed</b>{note.notClaimed}</p>{note.extra && <p className="system-extra"><b>One documented run</b>{note.extra.replace(/^One documented run \(release R2\.3\): /, "")}</p>}
              <div className="detail-links">{resource.links.map((link) => <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label} <ArrowUpRight size={14} /></a>)}</div>
            </div>
            {id === "myosim" && <figure className="system-diagram"><MyoSimArchitecture /><figcaption>The architecture MyoSim documents. Replayed decoder outputs and recorded data enter at the left.</figcaption></figure>}
            <div className={note.imageIds.length > 1 ? "shot-grid" : "shot-grid shot-grid--one"}>
              {note.imageIds.map((imgId) => { const im = images[imgId]; return <figure className="shot" key={im.id}><img src={im.src} width={im.width} height={im.height} alt={im.alt} loading="lazy" decoding="async" /><figcaption><span>{im.caption}</span><em>{im.notShown}</em></figcaption></figure>; })}
            </div>
          </article>
        );
      })}

      <article className="system-block system-block--registry" id="hmi">
        <header><div className="system-title"><h2>{humanMotorIntelligence.title}<small>registry v2.0.0</small></h2><StatusTag status={humanMotorIntelligence.status} /></div><p className="system-role">Programme registry, not a software stack</p></header>
        <div className="system-text">
          <p>{humanMotorIntelligence.description}</p>
          <p>{humanMotorIntelligence.publicReleaseScope}</p>
          <div className="boundary-box"><ShieldCheck size={19} /><div><h3>Limits</h3><p>{humanMotorIntelligence.boundary}</p></div></div>
          <div className="detail-links">{humanMotorIntelligence.links.map((link) => <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label} <ArrowUpRight size={14} /></a>)}</div>
        </div>
      </article>
    </section>

    <section className="section-close"><ShieldCheck size={18} /><p>The code, the archived releases and the commit history are the real record of what each platform does. A screenshot only shows that the interface runs.</p></section>
  </>;
}
