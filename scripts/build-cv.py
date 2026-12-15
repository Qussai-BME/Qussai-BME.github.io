#!/usr/bin/env python3
"""Builds client/public/cv/Qussai_Adlbi_CV.pdf (two pages, A4) from build/content.json.
Run `node scripts/export-content.mjs` first. The wording of the prose blocks below must match client/src/pages/CV.tsx."""
import json, os
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, HRFlowable, KeepTogether, Table, TableStyle, ListFlowable, ListItem, PageBreak

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = json.load(open(os.path.join(ROOT, "build/content.json"), encoding="utf-8"))
F = "/usr/share/fonts/truetype/crosextra/"
for n, f in [("Carlito", "Carlito-Regular.ttf"), ("Carlito-Bold", "Carlito-Bold.ttf"), ("Carlito-Italic", "Carlito-Italic.ttf"), ("Carlito-BoldItalic", "Carlito-BoldItalic.ttf")]:
    pdfmetrics.registerFont(TTFont(n, F + f))
pdfmetrics.registerFontFamily("Carlito", normal="Carlito", bold="Carlito-Bold", italic="Carlito-Italic", boldItalic="Carlito-BoldItalic")

TEAL, INK, GREY = HexColor("#0D6B66"), HexColor("#1A2B24"), HexColor("#5B6B65")
def st(name, **kw):
    base = dict(fontName="Carlito", textColor=INK); base.update(kw)
    return ParagraphStyle(name, **base)
body = st("body", fontSize=8.9, leading=11.2)
small = st("small", fontSize=8.4, leading=10.4, textColor=GREY)
h_sec = st("sec", fontName="Carlito-Bold", fontSize=10.6, leading=13, textColor=TEAL, spaceBefore=7, spaceAfter=1, keepWithNext=1)
h_job = st("job", fontName="Carlito-Bold", fontSize=9.4, leading=11.6, spaceBefore=3)
org = st("org", fontName="Carlito-Italic", fontSize=8.7, leading=10.6, textColor=TEAL)
bul = st("bul", fontSize=8.8, leading=11)

def P(t, s=body): return Paragraph(t, s)
def link(u, t=None): return f'<link href="{u}" color="#0D6B66"><u>{t or u.replace("https://","")}</u></link>'
def bullets(items): return ListFlowable([ListItem(P(i, bul), leftIndent=11, bulletColor=TEAL) for i in items], bulletType="bullet", start="•", leftIndent=11, bulletFontSize=8)
def sec(t):
    hr = HRFlowable(width="100%", thickness=0.6, color=TEAL, spaceAfter=3); hr.keepWithNext = 1
    return [P(t, h_sec), hr]
def row(title, date, o=None):
    t = Table([[P(title, h_job), P(date, st("d", fontName="Carlito-Bold", fontSize=8.8, leading=11.6, spaceBefore=3, textColor=GREY, alignment=2))]], colWidths=[None, 38*mm])
    t.setStyle(TableStyle([("VALIGN", (0,0), (-1,-1), "TOP"), ("LEFTPADDING",(0,0),(-1,-1),0), ("RIGHTPADDING",(0,0),(-1,-1),0), ("TOPPADDING",(0,0),(-1,-1),0), ("BOTTOMPADDING",(0,0),(-1,-1),0)]))
    return [t] + ([P(o, org)] if o else [])

pr, links = D["profile"], {l["label"]: l["href"] for l in D["profiles"]}
lab, prog, edu = D["lab"], D["programmes"], D["education"]
proj = {p["order"]: p for p in D["researchProjects"]}
label = lambda o: D["statusMeta"][proj[o]["status"]]["label"]
eng = D["engineeringProjects"][0]
sw = {r["id"]: r for r in D["softwareResources"]}

S = []
def keep(*fl): return [KeepTogether(list(fl))]
S += [P("CURRICULUM VITAE", st("k", fontName="Carlito-Bold", fontSize=8, textColor=GREY, leading=10)), P("QUSSAI ADLBI", st("n", fontName="Carlito-Bold", fontSize=21, leading=24, textColor=INK)), P(pr["identity"], st("i", fontSize=10.5, leading=13, textColor=TEAL))]
S += sec("1. PERSONAL INFORMATION")
S += [bullets(["<b>Full name:</b> Qussai Adlbi", "<b>Nationality:</b> Syrian", "<b>Address:</b> Hama, Syria", f'<b>Email:</b> {link("mailto:" + pr["email"], pr["email"])}']),
      P(f'<b>LinkedIn:</b> {link(links["LinkedIn"])} &nbsp;·&nbsp; <b>GitHub:</b> {link(links["GitHub"])} &nbsp;·&nbsp; <b>ORCID:</b> {link(links["ORCID"])}', body),
      P(f'<b>Google Scholar:</b> {link(links["Google Scholar"], "scholar.google.com")} &nbsp;·&nbsp; <b>ResearchGate:</b> {link(links["ResearchGate"])}', body)]
S += sec("2. PROFILE")
S += [P("I am a biomedical engineering student and an early-career researcher. My own research programme, Reliable Biosignal Decoding, asks how well intended movement can be read from surface EMG and EEG for people a model has never seen, and what happens when that reading drives a simulated controller. It consists of six independent studies, each with a public repository and archive, and I report each result with its protocol, its failures and its limits. A second programme, SurgIntent, has started with my graduation project, a virtual-reality training platform for one surgical procedure.")]
S += sec("3. RESEARCH EXPERIENCE AND AFFILIATIONS")
S += keep(*row("Research affiliation — ANIL (Al-Andalus Neuro-Medical Innovation Lab)", "Current", f'{lab["university"]}, Syria — official researcher through the university; the head of the lab supervises my work directly. An affiliation through the university.'),
          P("The lab works on neurotechnology and brain–computer interfaces, biosignals and wearable sensing, AI and digital health, and smart medical devices. It is new, and I describe my place in it as a researcher in training.", body))
S += keep(*row("Self-initiated researcher — Reliable Biosignal Decoding (Programme I)", "2025 – Present", "Six independent studies, each with its own public repository and archive"),
          bullets([
  f"<b>Papers 1 to 3 (sEMG).</b> A strict leave-one-subject-out benchmark on three NinaPro databases (73 subjects), then tests of classical alignment and of a lightweight adversarial network. Co-authored with Dr. Mohamad Ayham Darwich.",
  "<b>Papers 4 and 5 (EEG, EEG–EMG).</b> A 54-person OpenBMI evaluation of five fixed decoders, and a 24-person, eleven-class EEG–EMG comparison measured against chance. Single-author.",
  "<b>Paper 6 (control).</b> Offline replay of EEG decoder outputs in a deterministic simulator, 72,350 episodes. Single-author. Not an online or real-time system.",
  "<b>Research software.</b> MyoControl v0.5.0, MyoAdapt v2.0.0, MyoSim v0.1.6 and BioSignal-FM v4.0.3.1, with a programme registry (v2.0.0).",
]))
S += keep(*row("Programme II — SurgIntent", "2026 – Present", "Planning stage; no results claimed"),
          P("My graduation project, Surgical Training Using Virtual Reality, is its first part: a training platform for one bounded segment of robot-assisted laparoscopic cholecystectomy, with five levels, a learned agent and an adaptive coach. A desktop teleoperation baseline in Unity exists, with a Python analysis kit (117 tests passing). The Unity runtime acceptance, the headset build, the learned agent and the adaptive coach are still to be built or proved. The scope is being confirmed with my supervisors.", body))
S += keep(*row("Design and build — muscle-tension measurement device", "2025 – 2026", "Al-Andalus University for Medical Sciences, Syria — applied engineering coursework, graded 91% (Excellent)"),
          P("I co-designed and built a non-invasive surface-EMG device (Ag/AgCl electrodes, AD620 instrumentation amplifier, 20 Hz high-pass, 450 Hz low-pass, 50 Hz notch, rectifier and envelope filter, microcontroller acquisition and a Python interface for RMS, MAV and peak amplitude). It was delivered to the university as a course prototype. I have not validated it against a reference instrument and it is not a medical device.", body))
S += sec("4. WHAT THE WORK SHOWS")
S += [bullets([
  "<b>Metric integrity (Paper 1):</b> on NinaPro DB3, XGBoost reached 43.46% accuracy but 4.01% macro-F1, because it recognised rest almost perfectly (97.5%) and active gestures hardly at all (3.6%).",
  "<b>Negative results kept (Papers 2 and 3):</b> CORAL cut covariance distance by 81 to 90%, yet that did not reliably raise accuracy; the lightweight adversarial network did not beat its non-adversarial version across the three databases.",
  "<b>From accuracy to control (Paper 6):</b> in the simulator, the decoder with the highest task completion (66.48%) also made false grasps in 43.94% of episodes.",
])]
S.append(PageBreak())
S += sec("5. EDUCATION AND TRAINING")
S += keep(*row("B.Sc. in Biomedical Engineering", "Expected September 2027", edu[0]["institution"]),
          P("Graduation project (2026/2027): Surgical Training Using Virtual Reality, the first part of SurgIntent.", body))
e = edu[1]
S += keep(*row(e["title"], e["date"], e["institution"]),
          P(e["description"] + " Courses: " + "; ".join(e["coursework"]) + ".", body))
S += sec("6. MANUSCRIPTS")
S += [P("No journal publication yet. Code and data archives with DOIs are linked from the programme registry, " + link("https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", "github.com/Qussai-BME/Human-Motor-Intelligence-Programme") + ".", body), Spacer(1, 2)]
for o in ["01", "02", "03", "04", "05", "06"]:
    pj = proj[o]
    S += keep(P(f"<b>Paper {int(o)}.</b> {pj['title']} <font color='#5B6B65'>— {pj['authors']}. <i>{label(o)}.</i></font>", bul), Spacer(1, 2))
S += sec("7. RESEARCH SYSTEMS")
S += [bullets([f"<b>{sw[i]['title']} {sw[i]['version']}</b> — {sw[i]['role']}." for i in ["myocontrol", "myoadapt", "myosim", "biosignal-fm"] if sw[i].get('version')]), P("Research software, not products. None is a medical device.", small)]
S += sec("8. TECHNICAL SKILLS")
S += [bullets([f"<b>{t}:</b> {s}" for t, s in D["technicalCategories"]])]
S += sec("9. LANGUAGES")
S += [P("Arabic (native). English: used daily for coursework, research and writing; the Erasmus+ term was taught in English. I hold no language certificate.", body)]

S += sec("10. SELECTED LINKS")
repo = lambda i: next(l["href"] for l in sw[i]["links"] if l["kind"] == "repository")
S += [bullets([
  f'<b>Research site:</b> {link("https://qussai-bme.github.io/")}',
  f'<b>Programme registry:</b> {link("https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", "github.com/Qussai-BME/Human-Motor-Intelligence-Programme")}',
  f'<b>MyoControl:</b> {link(repo("myocontrol"))} &nbsp;·&nbsp; <b>MyoAdapt:</b> {link(repo("myoadapt"))}',
  f'<b>MyoSim:</b> {link(repo("myosim"))} &nbsp;·&nbsp; <b>BioSignal-FM:</b> {link(repo("biosignal-fm"))}',
])]

def foot(c, doc):
    c.saveState(); c.setFont("Carlito", 7.5); c.setFillColor(GREY)
    c.drawString(16*mm, 9*mm, "Qussai Adlbi · Curriculum Vitae · Updated December 2026"); c.drawRightString(A4[0]-16*mm, 9*mm, f"{doc.page} / 2"); c.restoreState()
out = os.path.join(ROOT, "client/public/cv/Qussai_Adlbi_CV.pdf")
doc = BaseDocTemplate(out, pagesize=A4, leftMargin=16*mm, rightMargin=16*mm, topMargin=13*mm, bottomMargin=15*mm, title="Qussai Adlbi — Curriculum Vitae", author="Qussai Adlbi", subject="Academic CV: biomedical engineering, biosignal decoding research", keywords="sEMG, EEG, cross-subject decoding, reproducibility")
doc.addPageTemplates([PageTemplate(id="p", frames=[Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="f", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=foot)])
doc.build(S)
print("wrote", out)
