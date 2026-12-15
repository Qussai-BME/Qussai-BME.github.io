import { ArrowDownToLine, ArrowUpRight, CircleCheck } from "lucide-react";
import { Link } from "wouter";
import { lab, profile, programmes, researchStages, softwareResources } from "@/content/portfolio";
import { images } from "@/content/assets";
import { ProgrammeMap, SurgIntentMap } from "@/components/Diagrams";
import { StatStrip } from "@/components/Ledger";
import { StatusTag } from "@/components/StatusTag";
import { SEO } from "@/components/SEO";
import { JsonLd, personSchema, researchProjectSchema } from "@/components/JsonLd";

const READ_PATHS = [
  ["30 seconds", "Who I am and what I ask", "A biomedical engineering student and a researcher at ANIL. Three places to check first:", [["/research/metric-integrity", "Paper 1: why a headline accuracy can mislead"], ["/research/control-utility", "Paper 6: accuracy against control in a simulator"], ["/outputs", "Every repository and DOI"]]],
  ["3 minutes", "The programme and what I built", "Six independent studies in three tracks, the software behind them, and a second programme that has just begun.", [["/research", "Programme I, six studies"], ["/systems", "Four research platforms"], ["/surgintent", "Programme II, SurgIntent"]]],
  ["15 minutes", "The evidence itself", "Each study has its protocol before its result and its limits beside its conclusion. Each repository says where reproduction starts.", [["/research/lite-dan", "A negative result, in full (Paper 3)"], ["/translation", "From research to tools"], ["/cv", "Academic CV"]]],
] as const;

export default function Home() {
  const featured = ["myocontrol", "myosim", "myoadapt", "biosignal-fm"].map((id) => softwareResources.find((r) => r.id === id)!);
  return (
    <>
      <SEO path="/" />
      <JsonLd data={personSchema} />
      <JsonLd data={researchProjectSchema} />
      <section className="home-hero" aria-labelledby="home-title">
        <aside className="hero-rail"><span>RESEARCH PROFILE</span><i /><p>Biomedical Engineering<br /><strong>Syria / Hungary</strong></p></aside>
        <div className="hero-copy-v3">
          <p className="eyebrow-v3"><i /> {profile.identity}</p>
          <h1 id="home-title">Reading intended movement from people a model has <em>never met.</em></h1>
          <p className="hero-statement">{profile.heroStatement}</p>
          <div className="hero-actions-v3"><Link href="/research" className="action-primary">Explore research <ArrowUpRight size={16} /></Link><a href={profile.cvDownload} download className="action-secondary">Download academic CV <ArrowDownToLine size={16} /></a></div>
          <p className="hero-footnote">Current focus: {profile.currentFocus}</p>
        </div>
        <figure className="hero-visual-v3"><ProgrammeMap /><figcaption><span>Six studies, three tracks, one test they all face</span><span>Conceptual map</span></figcaption></figure>
      </section>

      <StatStrip />

      <section className="start-here" aria-labelledby="start-title">
        <div className="start-heading"><p className="section-kicker-v3">Start here</p><h2 id="start-title">Thirty seconds, three minutes, <em>or fifteen.</em></h2></div>
        <div className="start-grid">{READ_PATHS.map(([time, title, text, links]) => <article key={time}><span>{time}</span><h3>{title}</h3><p>{text}</p><ul>{links.map(([href, label]) => <li key={href}><Link href={href}>{label} <ArrowUpRight size={13} /></Link></li>)}</ul></article>)}</div>
      </section>

      <section className="question-section-v3" aria-labelledby="question-title">
        <div className="section-index"><span>01</span><i /><span>THE QUESTION</span></div>
        <div className="question-grid-v3"><div><p className="section-kicker-v3">Programme I · {programmes.one.title}</p><h2 id="question-title">Doing well on familiar people says little about the <em>next person.</em></h2></div><div className="question-note"><p>A good accuracy figure, a model that holds up on new people, a system that survives noisy signals and something that helps a patient are four different things. Each result I report says which of them it speaks to.</p></div></div>
        
      </section>

      <section className="programme-section-v3" aria-labelledby="programme-title"><div className="programme-heading-v3"><div><p className="section-kicker-v3">{programmes.one.subtitle}</p><h2 id="programme-title">One question, <em>six studies.</em></h2></div><p>Each study starts where the previous one left a question open. They are six independent studies with their own repositories, not one model or one software stack.</p></div><div className="programme-list-v3">{researchStages.map(([number, title, summary, evidence]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{summary}</p><small><CircleCheck size={14} /> {evidence}</small></article>)}</div></section>

      <section className="home-systems" aria-labelledby="systems-title">
        <div className="programme-heading-v3"><div><p className="section-kicker-v3">The tools</p><h2 id="systems-title">Software built to run <em>my own experiments.</em></h2></div><p>Four open platforms. They are research software, not products.</p></div>
        <div className="home-systems-grid">
          <figure className="shot"><img src={images["myocontrol-signal"].src} width={images["myocontrol-signal"].width} height={images["myocontrol-signal"].height} alt={images["myocontrol-signal"].alt} loading="lazy" decoding="async" /><figcaption><span>{images["myocontrol-signal"].caption}</span></figcaption></figure>
          <ul className="home-systems-list">{featured.map((r) => <li key={r.id}><div><h3>{r.title}{"version" in r && r.version ? <small>{r.version}</small> : null}</h3><p>{r.role}</p></div><StatusTag status={r.status} /></li>)}</ul>
        </div>
        <Link href="/systems" className="text-link-v3">See the platforms, with screenshots <ArrowUpRight size={15} /></Link>
      </section>

      <section className="home-two" aria-labelledby="two-title">
        <div><p className="section-kicker-v3">{programmes.two.label}</p><h2 id="two-title">{programmes.two.title}: <em>a second programme, just begun.</em></h2><p>My graduation project, Surgical Training Using Virtual Reality, is its first part: a platform for one bounded segment of robot-assisted cholecystectomy, with five levels, a learned agent and an adaptive coach. So far only a desktop baseline exists.</p><Link href="/surgintent" className="action-secondary">Read the SurgIntent page <ArrowUpRight size={16} /></Link></div>
        <figure className="surg-figure"><SurgIntentMap /><figcaption><span>Conceptual map. Nothing shown here has been run on participants.</span></figcaption></figure>
      </section>

      <section className="home-lab home-lab--text" aria-labelledby="lab-title">
        <div><p className="section-kicker-v3">Where I work</p><h2 id="lab-title">A research lab at <em>my university.</em></h2><p>{lab.role} ANIL is new, and I describe my place in it as a researcher in training.</p><Link href="/about" className="text-link-v3">About the lab and my path <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="home-contact-cta"><div><p className="section-kicker-v3">Get in touch</p><h2>Questions, corrections or <em>an idea to try together.</em></h2></div><div><a href={`mailto:${profile.email}`} className="action-primary">Email {profile.email} <ArrowUpRight size={16} /></a><a href={profile.cvDownload} download className="action-secondary">Download CV <ArrowDownToLine size={16} /></a></div></section>
    </>
  );
}
