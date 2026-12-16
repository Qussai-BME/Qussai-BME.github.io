# Decision log (release 2.0.0)

1. **Kept the existing design language and restructured the content.** The editorial, paper-and-teal look already worked. The problem was length and repetition: Home was 13,800 px tall and Research 22,600. Home is now about 6,300 px.
2. **SurgIntent has its own page.** It was a third of the Research page. Programme I and Programme II no longer compete for the same space.
3. **New page, "From Research to Systems".** It holds the device, the simulator, the software and SurgIntent as cases, each with the same five questions. It does not use start-up language, and it says why.
4. **Did not embed GitDiagram output.** It is machine-generated and dense, and it would bring back the automated look you asked me to remove. I drew two clean SVG diagrams instead (the research line, MyoSim's architecture). Repositories are linked for the rest.
5. **The 91% for the device is back.** I had removed it because the brief says to check the project report first. You confirmed the grade on 9 December, so it is shown as author-stated. I still have not seen the report.
6. **Coursework.** All three course names are listed; only the Sensor Technologies and Biological Sensing grade (Excellent, 5/5) is shown, as you asked. The other two grades appear nowhere.
7. **No GPA and no English level.** The transcript GPA is old and the English placement document says it is not an official CEFR result.
8. **"256" is described as participant records.** The registry does not prove that no person appears in two datasets.
9. **Authors and contribution are separate.** Each record shows the author list, then "My contribution".
10. **Programme archive DOI kept.** The public repository's README and CITATION.cff both carry 24850757. The registry's own `outputs.json` does not list it, which is normal for the registry's own DOI.
11. **Cropped the MyoAdapt screenshot.** The lower part of the home screen calls it "the first open-source" platform of its kind. I do not make that claim, so the image shows only the header and counts.
12. **Opportunity hypotheses carry no market numbers.** None were verified.
13. **Neurasmus has no page.** Its call closed on 1 December 2026.
14. **ANIL logo.** Allowed on 9 December, removed on 11 December at your request (see 25).
15. **CV rebuilt to the specification's order.** Page 1: profile, research experience and affiliations, what the work shows. Page 2: education, manuscripts with statuses, systems, skills, links. ANIL is listed as an affiliation, separate from experience.
16. **Duplicate blocks removed.** The academic-path block I had moved to About repeated one already there, and the CV page opened with the same paragraph twice.
17. **Claim guards.** The build now fails on peer-reviewed or accepted wording, online or real-time claims, "digital twin", hardware-in-the-loop, the old GPA, claims that you founded or run ANIL, full or subtotal cholecystectomy, a built agent or coach, zero-calibration wording on Paper 2, and Papers 4 to 6 marked submitted.
18. **Fonts load without blocking rendering.**

## Open points for you
- Device acquisition board: Arduino Uno at 1 kHz, or the 12 to 16-bit ADC in the block diagram? The site says "microcontroller".
- Paper 1 author order.
- Whether the Meta Quest 2 headset is still the intended target.

## Round 2.1.0
19. **The registry is the reference.** Where the site and the registry disagreed on a title or a DOI, the site now follows the registry, except P4 and P5, whose registry titles are older than the final manuscripts.
20. **A status always says who says so.** "Submitted" for Paper 2 rests on your statement; the repository is silent. Papers 4 and 5 are not shown as ready to submit while the gate in their package is open.
21. **Counts come from records.** The stat strip says 9 because the registry marks 9 current records; P6 v1.0.1 and the registry's own DOI are named elsewhere and are not in that count.
22. **Device schematic left as drawn.** Its RG value disagrees with its stated gain; I translated the labels and flagged it instead of correcting your numbers.
23. **Overlaps were a layout fault.** Cards built for numerals were given text labels. They now use a wider label column that stacks on narrow screens.
24. **No claim about publishing Zenodo records.** Their state is unknown from here and is shown as such.

## Round 2.1.1
25. **Three images removed.** The two SurgIntent screenshots and the ANIL logo are gone from every page, the image register and the package. The Home block for Programme II now shows the conceptual map; the lab block is text only; the SurgIntent page keeps its map; the Translation case for SurgIntent has no figure. The device drawings, the app screenshots and the diagrams stay.

## Follow-up correction — 16 December 2026

26. **sEMG drawings corrected.** Removed the conflicting AD620 gain and resistor labels (RG = 49.4 kΩ and Gain = 10), together with the unsupported 12–16-bit ADC-resolution label. The remaining circuit layout, component labels, and other values were retained unchanged.
