import { ArrowUpRight, Compass, GraduationCap, Layers, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { RouteAxis } from "@/components/RouteAxis";
import { humanMotorIntelligence, lab, profile, technicalCategories } from "@/content/portfolio";
import { SEO } from "@/components/SEO";

const PHILOSOPHY = [
  ["Generalisation before memorisation", "A decoder has to work on people it did not see in training. A good average over familiar people does not answer that, so I ask the same question in each new signal: sEMG, then EEG, then fusion."],
  ["Evidence before claims", "A claim is only as strong as the protocol behind it. \"Observed in 22 people under strict LOSO\" can be checked. \"State of the art\" cannot."],
  ["Reproducibility before presentation", "A result that cannot be rerun to give the same file is not yet a result. That is why most of the programme includes a byte-identical rerun and an independent recomputation of the statistics."],
  ["Systems before isolated demonstrations", "An accuracy figure answers half the question. New ways to fail appear once a decoder's output drives a controller or a task, so the evaluation has to continue there."],
] as const;

const FUTURE_TIERS = [
  {
    label: "Active",
    heading: "What I am doing now",
    items: ["Papers 1 to 3: submitted, and waiting for the editors' decisions.", "Papers 4 and 5: manuscripts prepared; the final submission checks are still open.", "Paper 6: manuscript and submission package prepared; not submitted.", "Programme II, SurgIntent: confirming the scope of my graduation project, a virtual-reality training platform for one procedure, with my supervisors and a surgeon. Only a desktop baseline exists so far."],
  },
  {
    label: "Next",
    heading: "Possible extensions, not started",
    items: ["A stronger EEG baseline (spatial-filtering or Riemannian features) before asking again what fusion adds, and a second, independent EEG–EMG cohort.", "A decoder-to-controller study with decoders in the 0.65 to 0.9 accuracy range, which the real decoders I tested do not reach."],
  },
  {
    label: "Long-term",
    heading: "Where I hope this leads",
    items: ["Noninvasive BCI research built on the same evaluation habits.", "Research on subject-aware adaptive rehabilitation.", "Human–robot co-learning in surgical robotics, as Programme II, SurgIntent."],
  },
] as const;

export default function About() {
  return <><SEO path="/about" />
    
    <section className="page-hero about-hero"><p className="section-kicker-v3">Academic path</p><h1>Why cross-subject <em>decoding?</em></h1><p>The problem is easy to state. A decoder can look reliable in testing and then fail on a person whose signals were not in its training data. Whether a result could ever connect to an assistive device, a brain–computer interface or a human–robot system depends on how it handles that person.</p></section>

    <RouteAxis context="ACADEMIC PATH" stages={[{ label: "Foundation", detail: "biosignals and instrumentation" }, { label: "Philosophy", detail: "four working principles" }, { label: "Direction", detail: "evidence-gated systems research" }]} />

    <section className="about-body">
      <article><small>FOUNDATION · 01</small><GraduationCap size={22} /><h2>Biomedical engineering</h2><p>My degree gives me the engineering that the research uses directly: biosignals, instrumentation, medical-device design and computational methods. The programme narrows all of that to one problem, decoding intended movement across people.</p></article>
      <article><small>MOBILITY · 02</small><GraduationCap size={22} /><h2>Erasmus+ mobility</h2><p>I spent one semester at Pázmány Péter Catholic University in Budapest through Erasmus+, taking courses in artificial intelligence, neural interfaces and prostheses, and sensor technologies. It was a study term, not a degree or a research post.</p></article>
      <article><small>RECORD · 03</small><ShieldCheck size={22} /><h2>Human Motor Intelligence</h2><p>A public registry that links the six studies to their repositories and identifiers. It is not a live benchmark and not a clinical product.</p></article>
    </section>


    <section className="philosophy-section" aria-labelledby="lab-title">
      <div className="philosophy-heading"><p className="section-kicker-v3">Where I work</p><h2 id="lab-title">A lab, and a <em>supervisor.</em></h2><p>{lab.about}</p></div>
      <div className="philosophy-grid philosophy-grid--three"><article><GraduationCap size={19} /><h3>{lab.name} ({lab.short})</h3><p>{lab.role}</p><p>{lab.arabic} · {lab.tagline}</p></article><article><Layers size={19} /><h3>What the lab works on</h3><p>{lab.areas.join(" · ")}</p></article><article><Compass size={19} /><h3>How my work fits</h3><p>{lab.fit}</p></article></div>
    </section>

    <section className="philosophy-section" aria-labelledby="philosophy-title">
      <div className="philosophy-heading"><p className="section-kicker-v3">How I work</p><h2 id="philosophy-title">Four rules I <em>work by.</em></h2><p>They shape how I design a study and how I report it.</p></div>
      <div className="philosophy-grid">{PHILOSOPHY.map(([title, text]) => <article key={title}><Compass size={19} /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="tech-scope-section" aria-labelledby="tech-scope-title">
      <div><p className="section-kicker-v3">Technical scope</p><h2 id="tech-scope-title">Methods and <em>tools.</em></h2></div>
      <div className="tech-scope-grid">{technicalCategories.map(([title, skills]) => <article key={title}><Layers size={17} /><h3>{title}</h3><p>{skills}</p></article>)}</div>
    </section>

    <section className="future-tiers-section" aria-labelledby="future-tiers-title">
      <div><p className="section-kicker-v3">Future research</p><h2 id="future-tiers-title">What is done, what is next, and <em>where it could go.</em></h2><p>The four groups below keep what is finished apart from what I am doing now, what I might do next, and what I only hope for.</p></div>
      <div className="future-tiers-grid">{FUTURE_TIERS.map((tier) => <article key={tier.label} className={`future-tier future-tier--${tier.label.toLowerCase()}`}><span className="future-tier-label">{tier.label}</span><h3>{tier.heading}</h3><ul>{tier.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
    </section>
    <section className="section-close"><p>My work is missing advanced graduate coursework and long training beside experienced researchers. I have started that at ANIL, and a graduate programme would take it much further.</p><Link href="/research" className="action-primary">See the research programme <ArrowUpRight size={16} /></Link></section>
  </>;
}
