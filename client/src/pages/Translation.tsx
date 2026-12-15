import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { images } from "@/content/assets";
import { SEO } from "@/components/SEO";

type Case = { id: string; kind: string; title: string; problem: string; built: string; evidence: string; notShown: string; next: string; imageIds: string[]; href?: [string, string] };

const CASES: Case[] = [
  {
    id: "software", kind: "Open research software and a simulator", title: "Four platforms, one of them a simulator",
    problem: "A result in this field is hard to check when the code that produced it, and the tool that displays it, are private. A decoder's accuracy also says little about what happens when its output drives a controller, and Paper 6 needed a simulator that could replay that output exactly.",
    built: "BioSignal-FM, MyoControl, MyoAdapt and MyoSim, each with its own repository, an archived release and a running demonstration app. MyoSim is the non-clinical simulator.",
    evidence: "Public repositories, DOI-registered releases and the apps themselves.",
    notShown: "No clinical use, no product, and no record of use by anyone outside my own experiments. The simulator says nothing about hardware, patients or safety.",
    next: "Ask one outside researcher to rerun a released path and record where it breaks. Measure a real actuator before comparing it with the simulator's assumed model.",
    imageIds: ["myosim-run"], href: ["/systems", "What each platform does and does not claim"],
  },
  {
    id: "device", kind: "Prototype", title: "A muscle-tension measurement device",
    problem: "Surface EMG is often studied from public recordings. I wanted to see the whole signal chain, from electrode to number, on a bench.",
    built: "I co-designed and built a non-invasive surface-EMG device for a university course: Ag/AgCl electrodes, an AD620 instrumentation amplifier, high-pass, low-pass and 50 Hz notch filters, a rectifier and an envelope filter, then a microcontroller and a Python interface that computes RMS, MAV and peak amplitude. It was delivered to the university and graded 91% (Excellent).",
    evidence: "The two design drawings below, and the delivered coursework.",
    notShown: "I have not compared it with a reference instrument, so its accuracy is unknown. It is not a medical or diagnostic device.",
    next: "Record the same contraction with a reference amplifier and report the difference.",
    imageIds: ["semg-block", "semg-circuit"],
  },
  {
    id: "surgintent", kind: "Training platform, in development", title: "SurgIntent",
    problem: "Practising robotic surgery is expensive and hard to measure. A simulator could let a trainee practise, and a learning agent practise the same tasks, under the same safety rules.",
    built: "A desktop teleoperation baseline in Unity with a Peg Transfer task, and a Python analysis kit.",
    evidence: "The baseline, a broad field review (4 November 2026) and a working specification (4 December 2026).",
    notShown: "The headset build, the anatomy, the learned agent, the adaptive coach, any participant, and any evidence that training on it helps.",
    next: "Fix the clinical specification with a surgeon, and run the four early feasibility tests before building further.",
    imageIds: [], href: ["/surgintent", "Read the plan"],
  },
];

const HYPOTHESES = [
  ["Assistive interfaces", "Decoders that need no per-person calibration could matter for people who cannot easily provide calibration data. This is a hypothesis about a need. I have not spoken to anyone who has it."],
  ["Rehabilitation technology", "Reliable intent decoding might support adaptive rehabilitation exercises. Nothing I have done tests this with patients."],
  ["Surgical training tools", "Measurable, criterion-based practice in simulation could be useful to training programmes. SurgIntent exists to find out whether that is true, and so far it has not."],
  ["Human–robot interaction", "Studying what happens between a decoder and a controller could inform how such systems are gated and checked."],
  ["Biosignal-enabled devices", "Open, inspectable evaluation tools could help teams that build such devices to test them honestly."],
];

export default function Translation() {
  return <><SEO path="/translation" />
    <section className="page-hero"><p className="section-kicker-v3">Research translation</p><h1>From questions to tools, <em>one case at a time.</em></h1><p>Three things I have built or started building, each with the problem, what exists, the evidence, and what is not shown. This is engineering from a research habit. It is not a start-up page, and I have no company, customers or revenue.</p></section>

    <section className="case-stack">
      {CASES.map((c, i) => (
        <article className="case" id={c.id} key={c.id}>
          <header><span>{String(i + 1).padStart(2, "0")}</span><div><small>{c.kind}</small><h2>{c.title}</h2></div></header>
          <dl>
            <div><dt>The problem</dt><dd>{c.problem}</dd></div>
            <div><dt>What was built</dt><dd>{c.built}</dd></div>
            <div><dt>The evidence</dt><dd>{c.evidence}</dd></div>
            <div className="case-not"><dt>What is not shown</dt><dd>{c.notShown}</dd></div>
            <div><dt>The next step</dt><dd>{c.next}</dd></div>
          </dl>
          {c.imageIds.length > 0 && <div className={c.imageIds.length > 1 ? "shot-grid" : "shot-grid shot-grid--one"}>{c.imageIds.map((id) => { const im = images[id]; return <figure className="shot" key={id}><img src={im.src} width={im.width} height={im.height} alt={im.alt} loading="lazy" decoding="async" /><figcaption><span>{im.caption}</span></figcaption></figure>; })}</div>}
          {c.href && <Link href={c.href[0]} className="text-link-v3">{c.href[1]} <ArrowUpRight size={14} /></Link>}
        </article>
      ))}
    </section>

    <section className="programme-section-v3" aria-labelledby="hyp-title">
      <div className="programme-heading-v3"><div><p className="section-kicker-v3">Opportunity hypotheses</p><h2 id="hyp-title">Where this <em>might be useful.</em></h2></div><p>These are guesses, written down so that they can be tested. Each would need conversations with the people it is for, a prototype they can criticise, and evidence. I have cited no market size because I have not studied one.</p></div>
      <div className="programme-list-v3 programme-list-v3--labelled">{HYPOTHESES.map(([title, text]) => <article key={title}><span>Hypothesis</span><h3>{title}</h3><p>{text}</p><small>Needs customer discovery</small></article>)}</div>
    </section>

    <section className="section-close"><ShieldCheck size={18} /><p>ANIL, the lab I work in, says openly that an idea there might one day become a medical-technology start-up. I am not building one. If that ever changes, this page will say what exists and what does not.</p><Link href="/about">About ANIL and my path <ArrowUpRight size={15} /></Link></section>
  </>;
}
