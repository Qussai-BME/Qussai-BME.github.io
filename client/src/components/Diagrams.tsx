/**
 * Inline SVG diagrams for the site, so they inherit the page's type and color
 * tokens instead of loading external image files.
 */
import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { researchProjects, researchStages } from "@/content/portfolio";
import { studies, tracks } from "@/content/programme";

const INK = "#14241f";
const SIGNAL = "#0d6b66";
const SIGNAL_DEEP = "#104a47";
const CORAL = "#b75f48";
const LINE = "rgba(20,36,31,0.28)";
const PAPER = "#f6f1e9";

/** Small three-bar signal-pulse monogram, used as the site mark / favicon source. */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="14" width="5" height="14" rx="1" fill={CORAL} />
      <rect x="13.5" y="6" width="5" height="22" rx="1" fill={SIGNAL} />
      <rect x="23" y="18" width="5" height="10" rx="1" fill={SIGNAL_DEEP} />
    </svg>
  );
}

/** Hero diagram: biosignal -> representation -> unseen subject -> motor intent. */
export function HeroDiagram() {
  const nodes = [
    { x: 60, label: "Biosignal", sub: "raw sEMG / EEG" },
    { x: 260, label: "Representation", sub: "learned feature space" },
    { x: 460, label: "Unseen subject", sub: "held out entirely" },
    { x: 660, label: "Motor intent", sub: "decoded output" },
  ];
  return (
    <svg viewBox="0 0 720 260" width="100%" role="img" aria-labelledby="heroDiagramTitle">
      <title id="heroDiagramTitle">Diagram: a biosignal is transformed into a representation, evaluated on a subject the model has never seen, and decoded into motor intent</title>
      <line x1="60" y1="120" x2="660" y2="120" stroke={LINE} strokeWidth="1.5" />
      {nodes.slice(0, -1).map((n, i) => (
        <polygon key={i} points={`${n.x + 155},116 ${n.x + 155},124 ${n.x + 168},120`} fill={SIGNAL} />
      ))}
      {/* Node 1: waveform */}
      <g transform={`translate(${nodes[0].x - 34},86)`}>
        <rect x="0" y="0" width="68" height="68" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.35" />
        <path d="M6 34 L16 34 L21 16 L28 52 L34 22 L39 42 L46 34 L62 34" fill="none" stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Node 2: representation grid */}
      <g transform={`translate(${nodes[1].x - 34},86)`}>
        <rect x="0" y="0" width="68" height="68" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.35" />
        {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (
          <rect key={`${r}-${c}`} x={10 + c * 13} y={10 + r * 13} width="9" height="9"
            fill={SIGNAL} opacity={0.25 + ((r * 4 + c) % 5) * 0.14} />
        )))}
      </g>
      {/* Node 3: unseen subject (dashed outline = held out) */}
      <g transform={`translate(${nodes[2].x - 34},86)`}>
        <rect x="0" y="0" width="68" height="68" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.35" />
        <circle cx="34" cy="24" r="10" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="3 3" />
        <path d="M18 58 Q34 36 50 58" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
      </g>
      {/* Node 4: decoded intent = directional arrow burst */}
      <g transform={`translate(${nodes[3].x - 34},86)`}>
        <rect x="0" y="0" width="68" height="68" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.35" />
        <circle cx="34" cy="34" r="4" fill={SIGNAL_DEEP} />
        <path d="M34 34 L52 20" stroke={SIGNAL_DEEP} strokeWidth="2.4" strokeLinecap="round" markerEnd="url(#arrow)" />
      </g>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill={SIGNAL_DEEP} />
        </marker>
      </defs>
      {nodes.map((n, i) => (
        <g key={i}>
          <text x={n.x} y="176" textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="13" fill={INK}>{n.label}</text>
          <text x={n.x} y="194" textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="10.5" fill={INK} opacity="0.6">{n.sub}</text>
        </g>
      ))}
    </svg>
  );
}

/** Cross-subject generalisation diagram: a model trained on known subjects is
 *  evaluated on one it never saw during training. */
export function GeneralisationDiagram() {
  return (
    <svg viewBox="0 0 640 220" width="100%" role="img" aria-labelledby="genDiagramTitle">
      <title id="genDiagramTitle">Diagram: known subjects train a model; the open question is whether it still works on an unknown subject</title>
      <text x="20" y="28" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="12" letterSpacing="0.06em" fill={INK} opacity="0.55">KNOWN SUBJECTS</text>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${20 + i * 46},44)`}>
          <circle cx="14" cy="12" r="9" fill="none" stroke={SIGNAL} strokeWidth="2" />
          <path d="M2 40 Q14 22 26 40" fill="none" stroke={SIGNAL} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <line x1="160" y1="60" x2="250" y2="60" stroke={LINE} strokeWidth="1.5" />
      <polygon points="247,56 247,64 260,60" fill={INK} opacity="0.5" />
      <text x="205" y="46" textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="10.5" fill={INK} opacity="0.6">train</text>

      <g transform="translate(268,26)">
        <rect x="0" y="0" width="90" height="68" fill="none" stroke={INK} strokeWidth="1.4" />
        <text x="45" y="30" textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="12" fill={INK}>MODEL</text>
        <text x="45" y="47" textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="9.5" fill={INK} opacity="0.55">zero</text>
        <text x="45" y="59" textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="9.5" fill={INK} opacity="0.55">calibration</text>
      </g>

      <line x1="358" y1="60" x2="448" y2="60" stroke={LINE} strokeWidth="1.5" />
      <polygon points="445,56 445,64 458,60" fill={CORAL} />
      <text x="403" y="46" textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="10.5" fill={INK} opacity="0.6">evaluate on</text>

      <g transform="translate(466,44)">
        <circle cx="14" cy="12" r="9" fill="none" stroke={CORAL} strokeWidth="2" strokeDasharray="3 2.5" />
        <path d="M2 40 Q14 22 26 40" fill="none" stroke={CORAL} strokeWidth="2" strokeDasharray="3 2.5" strokeLinecap="round" />
      </g>
      <text x="466" y="28" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="12" letterSpacing="0.06em" fill={CORAL}>UNKNOWN</text>

      <line x1="20" y1="150" x2="620" y2="150" stroke={LINE} strokeWidth="1" strokeDasharray="1 4" />
      <text x="20" y="180" fontFamily="DM Serif Display" fontStyle="italic" fontSize="18" fill={INK}>Does it still work?</text>
      <text x="20" y="202" fontFamily="IBM Plex Sans" fontSize="11.5" fill={INK} opacity="0.62">This programme measures that, not accuracy on people the model already knows.</text>
    </svg>
  );
}

/** Six-stage research trajectory, read from researchStages in portfolio.ts.
 *  Nodes reveal progressively the first time the diagram scrolls into view (skipped entirely under prefers-reduced-motion). */
export function TrajectoryDiagram() {
  const n = researchStages.length;
  const width = 720;
  const stepX = (width - 80) / (n - 1);
  const ref = useRef<SVGSVGElement>(null);
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) { setRevealed(n); return; }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          researchStages.forEach((_, i) => {
            setTimeout(() => setRevealed((r) => Math.max(r, i + 1)), i * 160);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [n]);

  return (
    <svg ref={ref} viewBox={`0 0 ${width} 190`} width="100%" role="img" aria-labelledby="trajDiagramTitle">
      <title id="trajDiagramTitle">Diagram: the six-stage research trajectory from measuring the problem to testing action</title>
      <line x1="40" y1="70" x2={width - 40} y2="70" stroke={LINE} strokeWidth="1.5" />
      {researchStages.map((s, i) => {
        const x = 40 + i * stepX;
        const isCore = i < 3;
        const isRevealed = i < revealed;
        return (
          <g key={s[0]} style={{ opacity: isRevealed ? 1 : 0, transform: isRevealed ? "translateY(0)" : "translateY(6px)", transition: "opacity 420ms ease, transform 420ms ease" }}>
            <circle cx={x} cy="70" r="6" fill={isCore ? SIGNAL : CORAL} />
            <text x={x} y="30" textAnchor="middle" fontFamily="DM Serif Display" fontStyle="italic" fontSize="15" fill={INK}>{s[1]}</text>
            <text x={x} y="14" textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="10" letterSpacing="0.08em" fill={isCore ? SIGNAL_DEEP : CORAL} opacity="0.85">{s[0]}</text>
            <foreignObject x={x - stepX / 2 + 6} y="86" width={stepX - 12} height="95">
              <div style={{ fontFamily: "IBM Plex Sans", fontSize: "10.8px", lineHeight: 1.5, color: INK, opacity: 0.72, textAlign: "center" }}>{s[3]}</div>
            </foreignObject>
          </g>
        );
      })}
      <text x="40" y="185" fontFamily="IBM Plex Sans" fontSize="10" letterSpacing="0.05em" fill={SIGNAL_DEEP}>■ CORE: sEMG</text>
      <text x="160" y="185" fontFamily="IBM Plex Sans" fontSize="10" letterSpacing="0.05em" fill={CORAL}>■ EXTENSION: EEG, fusion, control</text>
    </svg>
  );
}

/** Systems ecosystem map: how the four platforms and Human Motor Intelligence relate. */
export function SystemsMapDiagram() {
  const boxes = [
    { x: 20, y: 90, label: "MyoControl", sub: "analysis" },
    { x: 213, y: 90, label: "MyoAdapt", sub: "adaptation" },
    { x: 406, y: 90, label: "BioSignal-FM", sub: "representation" },
    { x: 599, y: 90, label: "MyoSim", sub: "simulation" },
  ];
  return (
    <svg viewBox="0 0 740 220" width="100%" role="img" aria-labelledby="sysMapTitle">
      <title id="sysMapTitle">Diagram: four independent platforms linked through the Human Motor Intelligence registry</title>
      {boxes.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width="121" height="56" fill="none" stroke={INK} strokeWidth="1.3" opacity="0.5" />
          <text x={b.x + 60.5} y={b.y + 25} textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="12.5" fill={INK}>{b.label}</text>
          <text x={b.x + 60.5} y={b.y + 41} textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="9.5" fill={INK} opacity="0.55">{b.sub}</text>
          <line x1={b.x + 60.5} y1={b.y} x2={b.x + 60.5} y2="60" stroke={LINE} strokeWidth="1.4" />
        </g>
      ))}
      <line x1="80" y1="60" x2="660" y2="60" stroke={SIGNAL} strokeWidth="1.6" />
      <rect x="250" y="18" width="240" height="34" fill={PAPER} stroke={SIGNAL} strokeWidth="1.4" />
      <text x="370" y="40" textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="12" letterSpacing="0.03em" fill={SIGNAL_DEEP}>HUMAN MOTOR INTELLIGENCE</text>
      <text x="370" y="190" textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="10.5" fill={INK} opacity="0.6">the registry: studies, archives, limits</text>
    </svg>
  );
}

/** Central figure: the six studies of the Human Motor Intelligence programme in three tracks.
 *  Node fill follows each study's status in portfolio.ts, so the figure cannot drift from the records. */
export function ProgrammeMap() {
  const [, navigate] = useLocation();
  const PAPER_BRIGHT = "#fcfaf6";
  const colX = { semg: { x: 30, w: 300 }, eeg: { x: 345, w: 210 }, control: { x: 570, w: 120 } } as const;
  const nodeX: Record<string, number> = { P1: 80, P2: 180, P3: 280, P4: 400, P5: 500, P6: 630 };
  const nodeY = 222;
  const statusOf = (slug: string) => researchProjects.find((p) => p.slug === slug)?.status;
  const go = (slug: string) => navigate(`/research/${slug}`);
  return (
    <svg viewBox="0 0 720 520" width="100%" role="group" aria-labelledby="programmeMapTitle">
      <title id="programmeMapTitle">Map of the Human Motor Intelligence programme: six studies in three tracks, sEMG decoding, EEG and multimodal decoding, and intent-to-action control, with the discipline they share</title>
      <text x="360" y="34" textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={700} fontSize="9" letterSpacing="1.6" fill={SIGNAL_DEEP}>THE COMMON QUESTION</text>
      <text x="360" y="62" textAnchor="middle" fontFamily="DM Serif Display, Georgia, serif" fontSize="19" fill={INK}>Does a result survive a new person, a new modality, a new task?</text>
      {tracks.map((t) => {
        const c = colX[t.id];
        return (
          <g key={t.id}>
            <rect x={c.x} y={92} width={c.w} height={252} fill={SIGNAL} opacity={0.06} />
            <rect x={c.x} y={92} width={c.w} height={252} fill="none" stroke={LINE} />
            <text x={c.x + 14} y={116} fontFamily="IBM Plex Sans" fontWeight={700} fontSize="9" letterSpacing="1.4" fill={CORAL}>TRACK {t.no}</text>
            <text x={c.x + 14} y={136} fontFamily="IBM Plex Sans" fontWeight={600} fontSize={t.id === "control" ? 11 : 12} fill={INK}>{t.id === "control" ? "Intent to action" : t.title}</text>
          </g>
        );
      })}
      <line x1={nodeX.P1 + 22} y1={nodeY} x2={nodeX.P2 - 22} y2={nodeY} stroke={SIGNAL} strokeWidth="1.5" />
      <line x1={nodeX.P2 + 22} y1={nodeY} x2={nodeX.P3 - 22} y2={nodeY} stroke={SIGNAL} strokeWidth="1.5" />
      <line x1={nodeX.P4 + 22} y1={nodeY} x2={nodeX.P5 - 22} y2={nodeY} stroke={SIGNAL} strokeWidth="1.5" />
      {[["P3", "P4"], ["P5", "P6"]].map(([a, b]) => (
        <g key={a + b}>
          <line x1={nodeX[a] + 26} y1={nodeY} x2={nodeX[b] - 30} y2={nodeY} stroke={SIGNAL} strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
          <polygon points={`${nodeX[b] - 30},${nodeY - 4} ${nodeX[b] - 30},${nodeY + 4} ${nodeX[b] - 23},${nodeY}`} fill={SIGNAL} opacity="0.7" />
        </g>
      ))}
      {studies.map((s) => {
        const submitted = statusOf(s.slug) === "MANUSCRIPT_SUBMITTED";
        const x = nodeX[s.id];
        return (
          <g key={s.id} role="link" tabIndex={0} style={{ cursor: "pointer" }} onClick={() => go(s.slug)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(s.slug); } }}>
            <circle cx={x} cy={nodeY} r={22} fill={submitted ? SIGNAL : PAPER_BRIGHT} stroke={SIGNAL} strokeWidth="2" />
            <text x={x} y={nodeY + 4.5} textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={700} fontSize="13" fill={submitted ? PAPER : SIGNAL_DEEP}>{s.id}</text>
            <text x={x} y={nodeY + 44} textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={600} fontSize="10.5" fill={INK}>{s.mapLabel}</text>
          </g>
        );
      })}
      <g fontFamily="IBM Plex Sans" fontSize="9.5" fill={INK} opacity="0.62" textAnchor="middle">
        <text x="180" y="316">NinaPro DB2 · DB3 · DB7 · 73 participants</text>
        <text x="450" y="316">OpenBMI 54 · Jeong2020 24</text>
        <text x="630" y="308">EEGMMIDB · 105</text>
        <text x="630" y="322">72,350 episodes</text>
      </g>
      <rect x="30" y="368" width="660" height="88" fill={SIGNAL_DEEP} />
      <text x="48" y="392" fontFamily="IBM Plex Sans" fontWeight={700} fontSize="9" letterSpacing="1.6" fill={PAPER} opacity="0.7">WHAT ALL SIX SHARE</text>
      {[["Subject-held-out", "evaluation"], ["Limits stated", "beside each result"], ["Code and results", "archived with a DOI"], ["Non-clinical,", "offline evidence"]].map(([a, b], i) => (
        <g key={a}>
          {i > 0 && <line x1={48 + i * 160} y1={404} x2={48 + i * 160} y2={440} stroke={PAPER} opacity="0.3" />}
          <text x={60 + i * 160} y={420} fontFamily="IBM Plex Sans" fontWeight={600} fontSize="12" fill={PAPER}>{a}</text>
          <text x={60 + i * 160} y={437} fontFamily="IBM Plex Sans" fontSize="12" fill={PAPER} opacity="0.82">{b}</text>
        </g>
      ))}
      <g fontFamily="IBM Plex Sans" fontSize="10.5" fill={INK}>
        <circle cx="42" cy="486" r="7" fill={SIGNAL} stroke={SIGNAL} strokeWidth="2" />
        <text x="56" y="490">Submitted to a journal</text>
        <circle cx="208" cy="486" r="7" fill={PAPER_BRIGHT} stroke={SIGNAL} strokeWidth="2" />
        <text x="222" y="490">Manuscript complete</text>
        <text x="690" y="490" textAnchor="end" opacity="0.6">Conceptual map, not a data figure. Select a study to open its record.</text>
      </g>
    </svg>
  );
}

/** Conceptual map of the SurgIntent graduation project: one task engine, two kinds of operator, one safety rule, one coach. */
export function SurgIntentMap() {
  const levels = [["L1", "Navigation"], ["L2", "Grasp and retract"], ["L3", "Two-handed traction"], ["L4", "Controlled dissection"], ["L5", "Integrated segment"]];
  return (
    <svg viewBox="0 0 720 470" width="100%" role="img" aria-labelledby="surgMapTitle">
      <title id="surgMapTitle">Map of the SurgIntent graduation project: five training levels ending in a segment of robot-assisted cholecystectomy, a human and a learned agent working through the same tool interface and safety layer, recording, and an adaptive coach for the human</title>
      <text x="30" y="30" fontFamily="IBM Plex Sans" fontWeight={700} fontSize="9" letterSpacing="1.6" fill={SIGNAL_DEEP}>FIVE LEVELS, EACH WITH ITS OWN EXIT CRITERIA</text>
      {levels.map(([id, label], i) => {
        const x = 30 + i * 132, y = 128 - i * 16, h = 182 - y;
        return (
          <g key={id}>
            <rect x={x} y={y} width={120} height={h} fill={i === 4 ? SIGNAL_DEEP : SIGNAL} opacity={0.12 + i * 0.16} />
            <text x={x + 12} y={y + 22} fontFamily="DM Serif Display, Georgia, serif" fontSize="19" fill={i === 4 ? PAPER : INK}>{id}</text>
            <text x={x + 12} y={y + 40} fontFamily="IBM Plex Sans" fontWeight={600} fontSize="10" fill={i >= 3 ? PAPER : INK}>{label}</text>
          </g>
        );
      })}
      <g>
        <rect x="552" y="8" width="138" height="40" fill="none" stroke={CORAL} strokeWidth="1.5" />
        <text x="621" y="25" textAnchor="middle" fontFamily="IBM Plex Sans" fontWeight={700} fontSize="10.5" fill={CORAL}>Critical View of Safety</text>
        <text x="621" y="40" textAnchor="middle" fontFamily="IBM Plex Sans" fontSize="9.5" fill={INK}>and a pause, before any clip</text>
      </g>
      <line x1="621" y1="48" x2="621" y2="64" stroke={CORAL} strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="30" y="196" width="660" height="150" fill={SIGNAL} opacity="0.06" />
      <rect x="30" y="196" width="660" height="150" fill="none" stroke={LINE} />
      <text x="46" y="218" fontFamily="IBM Plex Sans" fontWeight={700} fontSize="9" letterSpacing="1.6" fill={SIGNAL_DEEP}>ONE TASK, TWO KINDS OF OPERATOR</text>
      {[["Human", "headset or desktop", 232], ["Learned agent", "from the simulator's state", 292]].map(([t, sub, y]) => (
        <g key={t as string}>
          <rect x="46" y={y as number} width="150" height="48" fill={PAPER} stroke={SIGNAL} strokeWidth="1.5" />
          <text x="58" y={(y as number) + 21} fontFamily="IBM Plex Sans" fontWeight={700} fontSize="12" fill={INK}>{t}</text>
          <text x="58" y={(y as number) + 39} fontFamily="IBM Plex Sans" fontSize="10" fill={INK} opacity="0.7">{sub}</text>
        </g>
      ))}
      <g fontFamily="IBM Plex Sans" fontSize="11" fill={INK}>
        <rect x="262" y="236" width="186" height="46" fill={PAPER} stroke={SIGNAL} strokeWidth="1.5" />
        <text x="355" y="256" textAnchor="middle" fontWeight={700}>Shared tool commands</text>
        <text x="355" y="272" textAnchor="middle" fontSize="10" opacity="0.7">same interface for both</text>
        <rect x="262" y="290" width="186" height="46" fill={SIGNAL_DEEP} />
        <text x="355" y="310" textAnchor="middle" fontWeight={700} fill={PAPER}>Procedure engine + safety layer</text>
        <text x="355" y="326" textAnchor="middle" fontSize="10" fill={PAPER} opacity="0.8">rules that never fade</text>
        <rect x="514" y="236" width="160" height="46" fill={PAPER} stroke={SIGNAL} strokeWidth="1.5" />
        <text x="594" y="256" textAnchor="middle" fontWeight={700}>Recording</text>
        <text x="594" y="272" textAnchor="middle" fontSize="10" opacity="0.7">events, motion, provenance</text>
        <rect x="514" y="290" width="160" height="46" fill={PAPER} stroke={CORAL} strokeWidth="1.5" />
        <text x="594" y="310" textAnchor="middle" fontWeight={700}>Adaptive coach</text>
        <text x="594" y="326" textAnchor="middle" fontSize="10" opacity="0.7">for the human only</text>
      </g>
      <g stroke={SIGNAL} strokeWidth="1.4" fill="none">
        <line x1="196" y1="256" x2="262" y2="259" /><line x1="196" y1="316" x2="262" y2="259" /><line x1="355" y1="282" x2="355" y2="290" />
        <line x1="448" y1="259" x2="514" y2="259" /><line x1="594" y1="282" x2="594" y2="290" strokeDasharray="3 3" />
      </g>
      <text x="30" y="384" fontFamily="IBM Plex Sans" fontWeight={700} fontSize="9" letterSpacing="1.6" fill={CORAL}>WHAT IT DOES NOT CLAIM</text>
      <text x="30" y="406" fontFamily="IBM Plex Sans" fontSize="11.5" fill={INK}>No surgery on a patient, no autonomous operation, no real tissue force, and no transfer of skill to an operating room.</text>
      <text x="30" y="426" fontFamily="IBM Plex Sans" fontSize="11.5" fill={INK}>Every element is marked built, decided or still to prove in the specification this map comes from.</text>
      <text x="690" y="452" textAnchor="end" fontFamily="IBM Plex Sans" fontSize="10" fill={INK} opacity="0.6">Conceptual map, not a data figure.</text>
    </svg>
  );
}

/** The programme as one line of questions. Conceptual: each station is covered by different studies and software. */
export function ResearchLine() {
  const stations = [
    { name: "Signal", studies: "sEMG, EEG", tools: "MyoControl · BioSignal-FM" },
    { name: "Evaluation", studies: "P1 · P4 · P5", tools: "strict held-out-person tests" },
    { name: "Generalisation", studies: "P2 · P3", tools: "MyoAdapt" },
    { name: "Intent", studies: "decoded movement", tools: "four EEG decoders, P6" },
    { name: "Decision", studies: "P6", tools: "confidence gate" },
    { name: "Action", studies: "simulated task", tools: "MyoSim" },
  ];
  const w = 1000, step = w / stations.length;
  return (
    <svg viewBox="0 0 1000 230" role="img" aria-labelledby="line-title line-desc" className="research-line">
      <title id="line-title">The research line, from signal to simulated action</title>
      <desc id="line-desc">Six stations: signal, evaluation, generalisation, intent, decision and action. Beneath each are the studies and software that cover it. Conceptual only; it is not a clinical device.</desc>
      <line x1="40" y1="78" x2="960" y2="78" style={{ stroke: "var(--signal)", strokeWidth: 1.5 }} />
      {stations.map((s, i) => {
        const cx = step * i + step / 2;
        return (
          <g key={s.name}>
            <circle cx={cx} cy="78" r="15" style={{ fill: i < 3 ? "var(--signal)" : "var(--paper-bright)", stroke: "var(--signal)", strokeWidth: 1.5 }} />
            <text x={cx} y="83" textAnchor="middle" style={{ fill: i < 3 ? "var(--paper-bright)" : "var(--signal-deep)", fontSize: 13, fontWeight: 700 }}>{i + 1}</text>
            <text x={cx} y="36" textAnchor="middle" style={{ fill: "var(--ink)", fontSize: 19, fontFamily: "DM Serif Display, Georgia, serif" }}>{s.name}</text>
            <text x={cx} y="124" textAnchor="middle" style={{ fill: "var(--coral-ink)", fontSize: 13, fontWeight: 700 }}>{s.studies}</text>
            <text x={cx} y="146" textAnchor="middle" style={{ fill: "var(--ink-soft)", fontSize: 12 }}>{s.tools}</text>
          </g>
        );
      })}
      <text x="40" y="206" style={{ fill: "var(--ink-soft)", fontSize: 12 }}>Stations 1 to 3 are tested on public recordings. Stations 4 to 6 are replayed offline in a simulator. None of this is a clinical or real-time system.</text>
    </svg>
  );
}

/** MyoSim's documented chain, one box per layer. */
export function MyoSimArchitecture() {
  const layers = ["Intent", "Decision engine", "Controller", "Safety", "MuJoCo", "Robot model", "Task", "Metrics and replay"];
  const bw = 108, gap = 14, y = 40;
  return (
    <svg viewBox="0 0 1000 150" role="img" aria-labelledby="ms-title ms-desc" className="research-line">
      <title id="ms-title">MyoSim architecture</title>
      <desc id="ms-desc">Eight layers in a line: intent, decision engine, controller, safety, MuJoCo, robot model, task, and metrics with replay.</desc>
      {layers.map((l, i) => {
        const x = 12 + i * (bw + gap);
        return (
          <g key={l}>
            <rect x={x} y={y} width={bw} height="52" style={{ fill: i === 3 ? "var(--signal-pale)" : "var(--paper-bright)", stroke: "var(--signal)", strokeWidth: 1.2 }} />
            <text x={x + bw / 2} y={y + 31} textAnchor="middle" style={{ fill: "var(--signal-deep)", fontSize: 11, fontWeight: 700 }}>{l}</text>
            {i < layers.length - 1 && <path d={`M${x + bw + 2} ${y + 26} h${gap - 4}`} style={{ stroke: "var(--ink-soft)", strokeWidth: 1.2 }} />}
          </g>
        );
      })}
      <text x="12" y="128" style={{ fill: "var(--ink-soft)", fontSize: 12 }}>A simulation and replay platform. It does not preprocess signals or train EMG and EEG decoders.</text>
    </svg>
  );
}
