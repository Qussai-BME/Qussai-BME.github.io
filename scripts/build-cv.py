#!/usr/bin/env python3
"""Build a two-page academic CV from build/content.json.

Run from the repository root after:
    node scripts/export-content.mjs
    python3 scripts/build-cv.py

The JSON is exported from client/src/content/portfolio.ts so the PDF uses
the same project, education, status and software records as the website.
"""

from __future__ import annotations

import html
import json
import os
import sys
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    HRFlowable,
    KeepTogether,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "build" / "content.json"
OUTPUT_PATH = ROOT / "client" / "public" / "cv" / "Qussai_Adlbi_CV.pdf"

if not DATA_PATH.exists():
    raise SystemExit(
        "Missing build/content.json. Run `node scripts/export-content.mjs` first."
    )

with DATA_PATH.open("r", encoding="utf-8") as handle:
    DATA = json.load(handle)

FONT_DIR = Path("/usr/share/fonts/truetype/crosextra")
FONT_FILES = {
    "Carlito": FONT_DIR / "Carlito-Regular.ttf",
    "Carlito-Bold": FONT_DIR / "Carlito-Bold.ttf",
    "Carlito-Italic": FONT_DIR / "Carlito-Italic.ttf",
    "Carlito-BoldItalic": FONT_DIR / "Carlito-BoldItalic.ttf",
}
for font_name, font_path in FONT_FILES.items():
    if not font_path.exists():
        raise SystemExit(
            f"Required font not found: {font_path}. Install fonts-crosextra-carlito."
        )
    pdfmetrics.registerFont(TTFont(font_name, str(font_path)))
pdfmetrics.registerFontFamily(
    "Carlito",
    normal="Carlito",
    bold="Carlito-Bold",
    italic="Carlito-Italic",
    boldItalic="Carlito-BoldItalic",
)

INK = HexColor("#1A2B24")
TEAL = HexColor("#0D6B66")
GREY = HexColor("#5B6B65")
PALE = HexColor("#E8F0EC")
LINE = HexColor("#C9D8D1")


def escape(value: object) -> str:
    return html.escape(str(value), quote=True)


def link(url: str, label: str | None = None) -> str:
    safe_url = escape(url)
    safe_label = escape(label if label is not None else url.removeprefix("https://"))
    return f'<link href="{safe_url}" color="#0D6B66"><u>{safe_label}</u></link>'


def style(name: str, **kwargs) -> ParagraphStyle:
    defaults = {"fontName": "Carlito", "textColor": INK}
    defaults.update(kwargs)
    return ParagraphStyle(name, **defaults)


styles = {
    "eyebrow": style("eyebrow", fontName="Carlito-Bold", fontSize=7.6, leading=9, textColor=GREY, spaceAfter=2),
    "name": style("name", fontName="Carlito-Bold", fontSize=23, leading=25, textColor=INK, spaceAfter=1),
    "identity": style("identity", fontSize=10.4, leading=12.4, textColor=TEAL, spaceAfter=5),
    "contact": style("contact", fontSize=8.1, leading=10.5, textColor=GREY, spaceAfter=2),
    "profile": style("profile", fontSize=9.35, leading=12.3, spaceAfter=1),
    "body": style("body", fontSize=8.75, leading=11.2, spaceAfter=2),
    "body_small": style("body_small", fontSize=8.25, leading=10.25, spaceAfter=1),
    "section": style("section", fontName="Carlito-Bold", fontSize=10.2, leading=12.1, textColor=TEAL, spaceBefore=7, spaceAfter=3, keepWithNext=True),
    "entry_title": style("entry_title", fontName="Carlito-Bold", fontSize=9.15, leading=11, spaceAfter=1, keepWithNext=True),
    "institution": style("institution", fontName="Carlito-Bold", fontSize=8.1, leading=9.8, textColor=GREY, spaceAfter=2),
    "meta": style("meta", fontSize=7.55, leading=9.2, textColor=GREY, spaceAfter=1),
    "paper_title": style("paper_title", fontName="Carlito-Bold", fontSize=8.2, leading=9.7, spaceAfter=1),
    "paper_meta": style("paper_meta", fontSize=7.45, leading=9.0, textColor=GREY, spaceAfter=1),
    "skill": style("skill", fontSize=8.0, leading=9.7, spaceAfter=1),
    "footer": style("footer", fontSize=7.1, leading=8.5, textColor=GREY),
}


def P(text: str, which: str = "body") -> Paragraph:
    return Paragraph(text, styles[which])


def section(title: str) -> list:
    return [
        Paragraph(escape(title.upper()), styles["section"]),
        HRFlowable(width="100%", thickness=0.55, color=LINE, spaceAfter=4),
    ]


def entry(title: str, date: str = "", institution: str = "", description: str = "") -> list:
    block = [P(escape(title), "entry_title")]
    if date:
        block.append(P(escape(date), "meta"))
    if institution:
        block.append(P(escape(institution), "institution"))
    if description:
        block.append(P(escape(description), "body"))
    return [KeepTogether(block), Spacer(1, 3)]


def paper_block(project: dict, status_meta: dict) -> list:
    status = status_meta.get(project.get("status", ""), {}).get("label", "Status to be confirmed")
    title = project.get("title", "Research study")
    short_title = project.get("shortTitle", "")
    authors = project.get("authors", "")
    order = int(project.get("order", "0"))
    return [
        KeepTogether(
            [
                P(f'<font color="#0D6B66"><b>Paper {order:02d} · {escape(short_title)}</b></font>', "paper_meta"),
                P(escape(title), "paper_title"),
                P(f'{escape(authors)} · <i>{escape(status)}</i>', "paper_meta"),
            ]
        ),
        Spacer(1, 3),
    ]


def bullet(text: str, small: bool = False) -> Paragraph:
    chosen = "body_small" if small else "body"
    return P(f'<font color="#0D6B66"><b>•</b></font> &nbsp;{text}', chosen)


profile = DATA["profile"]
profile_links = {item["label"]: item["href"] for item in DATA["profiles"]}
lab = DATA["lab"]
education = DATA["education"]
programmes = DATA["programmes"]
projects = sorted(DATA["researchProjects"], key=lambda item: int(item["order"]))
status_meta = DATA["statusMeta"]
engineering = DATA["engineeringProjects"]
software = {item["id"]: item for item in DATA["softwareResources"]}

story = []

# Header and contact details.
story.extend(
    [
        P("ACADEMIC CURRICULUM VITAE · DECEMBER 2026", "eyebrow"),
        P(escape(profile["name"]).upper(), "name"),
        P(escape(profile["identity"]), "identity"),
        P(
            f'{escape(profile.get("cityCountry", ""))} &nbsp;·&nbsp; '
            f'{link("mailto:" + profile["email"], profile["email"])}',
            "contact",
        ),
        P(
            " &nbsp;·&nbsp; ".join(
                [
                    link(profile_links.get("LinkedIn", ""), "LinkedIn"),
                    link(profile_links.get("GitHub", ""), "GitHub"),
                    link(profile_links.get("ORCID", ""), "ORCID"),
                    link(profile_links.get("Google Scholar", ""), "Google Scholar"),
                    link(profile_links.get("ResearchGate", ""), "ResearchGate"),
                ]
            ),
            "contact",
        ),
        Spacer(1, 4),
    ]
)

# Page 1: profile, education, affiliation and first research track.
story.extend(section("Profile"))
story.append(
    P(
        "Biomedical engineering student and early-career researcher working on reliable "
        "biosignal decoding, cross-subject evaluation and reproducible research. I initiated "
        "the Reliable Biosignal Decoding programme to examine how performance should be "
        "measured, how well models generalise to unseen people, and whether decoder outputs "
        "translate into useful behaviour in simulated control. The programme comprises six "
        "separate studies using sEMG, EEG and EEG–EMG data. A second programme, SurgIntent, "
        "explores human–robot co-learning through a virtual-reality surgical-training "
        "graduation project.",
        "profile",
    )
)

story.extend(section("Education & International Experience"))
for item in education:
    title = item["title"]
    desc = item["description"]
    block = [
        P(escape(title), "entry_title"),
        P(escape(item.get("date", "")), "meta"),
        P(escape(item.get("institution", "")), "institution"),
        P(escape(desc), "body_small"),
    ]
    if item.get("coursework"):
        block.append(
            P(
                "<b>Selected coursework:</b> " + escape("; ".join(item["coursework"])),
                "body_small",
            )
        )
        block.append(
            P(
                "<b>Academic distinction:</b> Completed the MSc-level course "
                "<i>Sensor Technologies and Biological Sensing</i> with the highest grade "
                "(5/5, Excellent) while enrolled in the B.Sc. programme.",
                "body_small",
            )
        )
        block.append(
            P(
                "<b>Faculty:</b> Faculty of Information Technology and Bionics, "
                "Pázmány Péter Catholic University.",
                "body_small",
            )
        )
    story.extend([KeepTogether(block), Spacer(1, 4)])

story.extend(section("Research Affiliation"))
story.extend(
    [
        P(escape(lab["name"]), "entry_title"),
        P(escape(lab["university"]), "institution"),
        P(escape(lab["role"]), "body_small"),
        P("<b>Research areas:</b> " + escape("; ".join(lab["areas"])), "body_small"),
    ]
)

story.extend(section("Research Programme I · Reliable Biosignal Decoding"))
story.extend(
    [
        P(escape(programmes["one"]["subtitle"]), "entry_title"),
        P(escape(programmes["one"]["status"]), "meta"),
        P(escape(programmes["one"]["description"]), "body_small"),
        bullet(
            "<b>sEMG evaluation:</b> strict leave-one-subject-out benchmarking across "
            "three NinaPro databases, covering 73 participants and examining how class "
            "imbalance can make overall accuracy overstate gesture recognition.",
            small=True,
        ),
        bullet(
            "<b>Generalisation:</b> controlled tests of classical domain alignment and "
            "adversarial adaptation, with negative and inconclusive findings retained "
            "rather than presented as consistent improvements.",
            small=True,
        ),
        bullet(
            "<b>EEG and multimodal work:</b> fixed-decoder evaluation and chance-referenced "
            "EEG, EMG and fusion comparisons, followed by offline replay in a deterministic "
            "simulator. Paper 6 is not an online or real-time BCI system.",
            small=True,
        ),
        P("<b>Research boundary:</b> " + escape(programmes["one"]["boundary"]), "body_small"),
    ]
)

story.extend(section("Research Manuscripts · Papers 1–3 · sEMG"))
for project in projects:
    if int(project["order"]) <= 3:
        story.extend(paper_block(project, status_meta))

story.append(PageBreak())

# Page 2: remaining manuscripts, SurgIntent, engineering, software and skills.
story.extend(section("Research Manuscripts · Papers 4–6 · EEG, Fusion & Control"))
for project in projects:
    if int(project["order"]) >= 4:
        story.extend(paper_block(project, status_meta))

story.extend(section("Selected Findings"))
story.extend(
    [
        bullet(
            "<b>Metric integrity:</b> on NinaPro DB3, XGBoost reached 43.46% accuracy "
            "but 4.01% macro-F1, showing how class imbalance can conceal poor active-gesture recognition.",
            small=True,
        ),
        bullet(
            "<b>Domain adaptation:</b> CORAL reduced measured covariance distance by 81–90%, "
            "but recognition gains were modest and varied by cohort.",
            small=True,
        ),
        bullet(
            "<b>EEG–EMG fusion:</b> neither tested fusion pipeline outperformed EEG-only "
            "after Holm correction in the 24-participant, eleven-class study; all four "
            "pipelines remained below the stratified-dummy macro-F1 reference.",
            small=True,
        ),
        bullet(
            "<b>Simulated control:</b> the decoder with the highest task-completion rate "
            "(66.48%) also produced false grasps in 43.94% of episodes. This was an offline "
            "simulation result, not a real-time control result.",
            small=True,
        ),
    ]
)

story.extend(section("Research Programme II · SurgIntent"))
story.extend(
    [
        P(escape(programmes["two"]["title"] + ": " + programmes["two"]["subtitle"]), "entry_title"),
        P(escape(programmes["two"]["status"]), "meta"),
        P(escape(programmes["two"]["summary"]), "body_small"),
        P("<b>Boundary:</b> " + escape(programmes["two"]["boundary"]), "body_small"),
    ]
)

story.extend(section("Applied Engineering"))
for item in engineering:
    block = [
        P(escape(item["title"]), "entry_title"),
        P(escape(item.get("type", "")) + " · " + escape(item.get("status", "")), "meta"),
        P(escape(item.get("description", "")), "body_small"),
        P("<b>Limitations:</b> " + escape(item.get("boundary", "")), "body_small"),
    ]
    story.extend([KeepTogether(block), Spacer(1, 3)])

story.extend(section("Research Software & Open Science"))
for software_id in ["myocontrol", "myoadapt", "myosim", "biosignal-fm"]:
    item = software.get(software_id)
    if not item:
        continue
    version = f' {escape(item["version"])}' if item.get("version") else ""
    story.append(
        bullet(
            f'<b>{escape(item["title"])}{version}:</b> {escape(item["role"])}. '
            + " · ".join(
                link(entry["href"], entry["label"])
                for entry in item.get("links", [])
                if entry.get("kind") == "repository"
            ),
            small=True,
        )
    )
story.append(
    P(
        "Human Motor Intelligence is the programme registry for the six studies, their "
        "publication states, archives and evidence boundaries. These are research tools, "
        "not clinical products or medical devices.",
        "body_small",
    )
)

story.extend(section("Technical Skills"))
for category, skills in DATA["technicalCategories"]:
    story.append(
        P(f"<b>{escape(category)}:</b> {escape(skills)}", "skill")
    )

story.extend(section("Languages & Selected Links"))
story.append(
    P(
        "<b>Arabic:</b> Native. <b>English:</b> Used for university coursework, research "
        "reading, technical writing and academic communication, including an English-taught "
        "Erasmus+ semester. No standardised language certificate is claimed.",
        "body_small",
    )
)
story.append(
    P(
        "Research site: " + link("https://qussai-bme.github.io/", "qussai-bme.github.io")
        + " &nbsp;·&nbsp; Programme registry: "
        + link("https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", "Human Motor Intelligence")
        + " &nbsp;·&nbsp; GitHub: "
        + link(profile_links.get("GitHub", ""), "Qussai-BME"),
        "contact",
    )
)


def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.45)
    canvas.line(16 * mm, 13 * mm, A4[0] - 16 * mm, 13 * mm)
    canvas.setFont("Carlito", 7.2)
    canvas.setFillColor(GREY)
    canvas.drawString(16 * mm, 8.5 * mm, "Qussai Adlbi · Academic CV · Updated 16 December 2026")
    canvas.drawRightString(A4[0] - 16 * mm, 8.5 * mm, f"Page {doc.page}")
    canvas.restoreState()


OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
doc = BaseDocTemplate(
    str(OUTPUT_PATH),
    pagesize=A4,
    leftMargin=16 * mm,
    rightMargin=16 * mm,
    topMargin=13 * mm,
    bottomMargin=18 * mm,
    title="Qussai Adlbi — Academic Curriculum Vitae",
    author="Qussai Adlbi",
    subject="Biomedical engineering, biosignal decoding and research engineering",
    keywords="Biomedical Engineering, sEMG, EEG, BCI, research, biosignal decoding",
)
frame = Frame(
    doc.leftMargin,
    doc.bottomMargin,
    doc.width,
    doc.height,
    id="cv-frame",
    leftPadding=0,
    rightPadding=0,
    topPadding=0,
    bottomPadding=0,
)
doc.addPageTemplates([PageTemplate(id="cv", frames=[frame], onPage=footer)])
doc.build(story)

print(f"Generated: {OUTPUT_PATH}")
