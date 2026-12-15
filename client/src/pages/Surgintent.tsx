import { ArrowUpRight, Check, CircleDashed, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { programmes } from "@/content/portfolio";
import { SurgIntentMap } from "@/components/Diagrams";
import { StatusTag } from "@/components/StatusTag";
import { SEO } from "@/components/SEO";

const two = programmes.two;
const entry = (kicker: string) => two.graduationProject.find((e) => e[0] === kicker)!;

const BUILT = [
  "A desktop teleoperation baseline in Unity, with a Peg Transfer task",
  "A shared tool-command contract between the operator and the simulation",
  "Event and motion recording with sampling diagnostics",
  "A Python analysis kit whose 117 tests pass",
];
const DECIDED = [
  "One procedure: a bounded segment of robot-assisted laparoscopic cholecystectomy",
  "Five levels, L1 to L5, with progression by criteria",
  "A learned control agent that starts from a scripted baseline",
  "An explainable adaptive coach, and a deterministic safety layer that sits outside the agent",
];
const UNPROVEN = [
  "That the Unity code runs and is accepted on the target setup",
  "Headset support (Meta Quest 2 is the intended target, and is not assumed to work)",
  "Anatomy and tissue interaction",
  "The learned agent and the adaptive coach",
  "Any participant data, and any learning or clinical effect",
];
const LEVELS = [
  ["L1", "Anatomical navigation", "Find the structures and move around them."],
  ["L2", "Grasp and retract", "Hold and retract the gallbladder."],
  ["L3", "Two hands", "Traction and countertraction, together."],
  ["L4", "Controlled dissection", "Work near anatomy that must stay protected."],
  ["L5", "The integrated segment", "The whole bounded segment, with the safety rule enforced."],
];
const PLAN = [
  ["WP0", "Specification", "Fix the clinical and research specification with a surgeon."],
  ["WP1", "Architecture", "Rebuild the architecture on what the baseline taught."],
  ["WP2", "Anatomy and physics", "Add the anatomy and approximate tissue behaviour."],
  ["WP3", "Levels as tasks", "Turn the five levels into tasks with exit criteria."],
  ["WP4", "Learned agent", "Scripted baseline, then behaviour cloning."],
  ["WP5", "Adaptive coach", "Help that fades, with independent tests."],
  ["WP6", "Experiments", "Validate and run the three experiments."],
  ["WP7", "Release", "Package it so that others can rerun it."],
];
const ARCH = [
  ["Baseline", "SURGINTENT A.3.1, Advanced Teleoperation 0.3, in Unity 6000.3.28f1: a desktop view with a Peg Transfer task. It is the code I will reuse step by step."],
  ["Shared contract", "One tool-command interface that a person with a headset or a desktop and a learned agent would both use, so that their behaviour can be compared."],
  ["Recording", "Three logs per attempt: events, motion, and sampling diagnostics, with identifiers so that splits can be made by operator, scenario and session."],
  ["Analysis", "A Python kit that reads those logs. Its 117 tests passing says nothing yet about the Unity build or a headset."],
];
const RISKS = [
  ["Scope changed without surgical sign-off", "A wrong anatomical or procedural step would teach the wrong thing. The specification requires WP0 review by a surgeon and change control before WP1."],
  ["Too much at once", "Agent, coach and physics together could leave none of them finished. Early feasibility tests and a fixed minimum scope are the response."],
  ["The agent breaks a safety rule", "A deterministic safety layer sits outside the learned agent, and negative tests run on every agent release."],
  ["Reward hacking", "An agent can raise its reward without doing the task. Outcomes are judged on task state, on held-out cases, with success conditional on safety."],
  ["Leakage between training and test", "Splits are made by operator, scenario and session, and the identifiers are kept."],
  ["The headset does not work", "Quest 2 support is checked early, with a desktop fallback stated openly."],
];
const DETAIL_ORDER = ["Why this procedure", "Realism", "Learned agent", "Adaptive coach", "Measuring", "Evaluation", "Headset"];

export default function Surgintent() {
  const intro = entry("Graduation project");
  const stands = entry("Where it stands");
  const ethics = entry("Data and ethics");
  const plan = entry("Work plan");
  const curriculum = entry("Curriculum");
  return <><SEO path="/surgintent" />
    <section className="page-hero"><p className="section-kicker-v3">{two.label} · {two.title}</p><h1>One procedure, five levels, and a plain list of <em>what does not exist yet.</em></h1><p>{two.subtitle}. It asks how a surgical task, and the way someone does it, can be written down so that it can be measured, compared and taught. The first part is my graduation project. A desktop baseline exists, and the rest is still being specified.</p><p className="hero-status"><StatusTag status="RESEARCH_IN_PROGRESS" /><span>{two.status}</span></p></section>

    <section className="ledger-three" aria-labelledby="ledger3-title">
      <h2 id="ledger3-title" className="visually-hidden">What is built, what is decided and what is still to prove</h2>
      <article><span className="ledger-three-tag ledger-three-tag--built"><Check size={14} /> Built</span><ul>{BUILT.map((t) => <li key={t}>{t}</li>)}</ul></article>
      <article><span className="ledger-three-tag ledger-three-tag--decided"><CircleDashed size={14} /> Decided</span><ul>{DECIDED.map((t) => <li key={t}>{t}</li>)}</ul></article>
      <article><span className="ledger-three-tag ledger-three-tag--open"><ShieldCheck size={14} /> Still to prove</span><ul>{UNPROVEN.map((t) => <li key={t}>{t}</li>)}</ul></article>
      <p className="ledger-three-note">{stands[3]} The scope changed on 4 December 2026. It needs review by my supervisors and the ethics committee, and I do not assume that an earlier approval covers it. No participant data have been collected.</p>
    </section>

    <section className="programme-section-v3 surg-intro" aria-labelledby="platform-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">The graduation project</p><h2 id="platform-title">Surgical Training <em>Using Virtual Reality.</em></h2></div><p>{intro[2]}</p></div>
      <figure className="surg-figure"><SurgIntentMap /><figcaption><span>Conceptual map of the graduation project. Nothing shown here has been run on participants.</span></figcaption></figure>
    </section>

    <section className="programme-section-v3" aria-labelledby="levels-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">Curriculum</p><h2 id="levels-title">Five levels, <em>one safety rule.</em></h2></div><p>{curriculum[2]}</p></div>
      <ol className="ladder">{LEVELS.map(([lv, name, text]) => <li key={lv}><b>{lv}</b><h3>{name}</h3><p>{text}</p></li>)}</ol>
      <p className="ladder-note">{curriculum[3]}</p>
    </section>

    <section className="programme-section-v3" aria-labelledby="design-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">Design</p><h2 id="design-title">How the platform <em>would work.</em></h2></div><p>Each block says what I plan and, in the small print, where it stops.</p></div>
      <div className="programme-list-v3 programme-list-v3--labelled">{DETAIL_ORDER.map((k) => { const e = entry(k); return <article key={k}><span>{e[0]}</span><h3>{e[1]}</h3><p>{e[2]}</p><small>{e[3]}</small></article>; })}</div>
    </section>

    <section className="programme-section-v3" aria-labelledby="arch-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">Implementation</p><h2 id="arch-title">What the code <em>is built on.</em></h2></div><p>Only the baseline and the analysis kit exist. The rest is the structure the specification sets out.</p></div>
      <div className="programme-list-v3 programme-list-v3--labelled">{ARCH.map(([title, text]) => <article key={title}><span>Component</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="programme-section-v3" aria-labelledby="plan-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">Work plan</p><h2 id="plan-title">Eight packages, <em>four early tests.</em></h2></div><p>{plan[2].split(" Four small")[1] ? `Four small${plan[2].split(" Four small")[1]}` : plan[2]} {plan[3]}</p></div>
      <ol className="wp-strip">{PLAN.map(([id, name, text]) => <li key={id}><b>{id}</b><h3>{name}</h3><p>{text}</p></li>)}</ol>
    </section>

    <section className="programme-section-v3" aria-labelledby="risks-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">Risks</p><h2 id="risks-title">What could <em>go wrong.</em></h2></div><p>Six of the twelve risks in the specification's register, with how each is handled. The register is the working draft of 4 December 2026 and has not been frozen.</p></div>
      <div className="programme-list-v3 programme-list-v3--labelled">{RISKS.map(([title, text]) => <article key={title}><span>Risk</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="programme-section-v3" aria-labelledby="ethics-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">Data and ethics</p><h2 id="ethics-title">What I <em>will protect.</em></h2></div><p>{ethics[2]}</p></div>
      <div className="boundary-box"><ShieldCheck size={19} /><div><h3>Before any data</h3><p>{ethics[3]} {two.boundary}</p></div></div>
    </section>

    <section className="programme-section-v3" aria-labelledby="wider-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">The wider programme</p><h2 id="wider-title">Three strands, <em>only two of them mine for now.</em></h2></div><p>{two.description} {two.relation}</p></div>
      <div className="programme-list-v3 programme-list-v3--labelled">{two.origin.map(([kicker, title, text, note]) => <article key={title}><span>{kicker}</span><h3>{title}</h3><p>{text}</p><small>{note}</small></article>)}{two.strands.map(([kicker, title, text, note]) => <article key={title}><span>{kicker}</span><h3>{title}</h3><p>{text}</p><small>{note}</small></article>)}</div>
    </section>

    <section className="programme-section-v3" aria-labelledby="foundations-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">What SurgIntent stands on</p><h2 id="foundations-title">The work this plan <em>builds on.</em></h2></div><p>{two.foundationsNote}</p></div>
      <div className="programme-list-v3 programme-list-v3--labelled">{two.foundations.map(([title, source, why, href]) => <article key={title}><span>{source}</span><h3>{title}</h3><p>{why}</p><small><a href={href} target="_blank" rel="noreferrer">Open the source <ArrowUpRight size={12} /></a></small></article>)}</div>
    </section>

    <section className="section-close"><ShieldCheck size={18} /><p>{two.translation[0][2]}</p><Link href="/translation">How the research could become systems <ArrowUpRight size={15} /></Link></section>
  </>;
}
