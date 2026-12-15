import { ArrowUpRight, CircleCheck } from "lucide-react";
import { Link } from "wouter";
import { methodTerms, profile, programmes, researchProjects } from "@/content/portfolio";
import { protocolVocabulary, studies, synthesis, tracks, verificationPath } from "@/content/programme";
import { ResearchCard } from "@/components/ResearchCard";
import { ResearchLine } from "@/components/Diagrams";
import { SEO } from "@/components/SEO";

export default function Research() {
  return <><SEO path="/research" />
    <section className="page-hero"><p className="section-kicker-v3">{programmes.one.label} · {programmes.one.title}</p><h1>Six studies that all ask: does it hold for the <em>next person?</em></h1><p>{profile.longQuestion}</p></section>
    <section className="map-section"><figure className="line-figure"><ResearchLine /></figure></section>

    <section className="programme-section-v3" aria-labelledby="three-title"><div className="programme-heading-v3"><div><p className="section-kicker-v3">{programmes.one.subtitle}</p><h2 id="three-title">Three questions, <em>six studies.</em></h2></div><p>{programmes.one.description} Studies 1 to 3 follow one argument about cross-subject sEMG. Studies 4 to 6 ask whether it still holds for EEG, for EEG with EMG, and for control.</p></div><div className="programme-list-v3 programme-list-v3--labelled">{programmes.one.threads.map(([name, papers, text]) => <article key={name}><span>{papers}</span><h3>{name}</h3><p>{text}</p></article>)}</div></section>

    <section className="research-index research-index--solo" aria-label="The six studies"><div className="research-index-list">
      {tracks.map((track) => <div key={track.id}>
        <p className={track.id === "semg" ? "track-heading" : "track-heading track-heading--extension"}>Track {track.no} · {track.title}</p>
        <p className="track-focus">{track.focus}</p>
        {track.studies.map((id) => { const study = studies.find((x) => x.id === id)!; const project = researchProjects.find((p) => p.slug === study.slug)!; return <div key={id}><ResearchCard project={project} /><ul className="headline-list" aria-label={`${id} headline results`}>{study.headline.map((h) => <li key={h}>{h}</li>)}</ul></div>; })}
      </div>)}
    </div></section>

    <section className="synthesis-section" aria-labelledby="synthesis-title"><div><p className="section-kicker-v3">Taken together</p><h2 id="synthesis-title">What the six studies <em>add up to.</em></h2><p>{synthesis.thread}</p></div><div className="synthesis-columns"><article><h3>What they support</h3><ul>{synthesis.supports.map((t) => <li key={t}>{t}</li>)}</ul></article><article className="synthesis-not"><h3>What they do not support</h3><ul>{synthesis.doesNotSupport.map((t) => <li key={t}>{t}</li>)}</ul></article></div></section>

    <section className="programme-section-v3" aria-labelledby="verify-title"><div className="programme-heading-v3"><div><p className="section-kicker-v3">For reviewers</p><h2 id="verify-title">How to check <em>this programme.</em></h2></div><p>Three levels, from reading to rerunning, each with its limits. Every archive record and its state is listed on the <Link href="/outputs">outputs page</Link>.</p></div><div className="programme-list-v3">{verificationPath.map(([n, title, text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p><small /></article>)}</div></section>

    <section className="method-glossary"><div><p className="section-kicker-v3">Vocabulary</p><h2>Words I use <em>with care.</em></h2><p>The same word can mean different protocols in different studies, so I define each term once, here.</p></div><div className="term-list">{methodTerms.map(([term, definition], index) => <article key={term}><span>{String(index + 1).padStart(2, "0")}</span><h3>{term}</h3><p>{definition}</p></article>)}</div><div className="vocab-grid">{protocolVocabulary.map(([term, text]) => <div key={term}><b>{term}</b><p>{text}</p></div>)}</div></section>

    <section className="section-close"><CircleCheck size={18} /><p>SurgIntent, my second programme, is not a seventh study and does not build on these results. It has its own page, with what exists and what does not.</p><Link href="/surgintent">Open the SurgIntent page <ArrowUpRight size={15} /></Link></section>
  </>;
}
