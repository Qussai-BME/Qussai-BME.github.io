# Changelog

## 2.1.1 — 11 December 2026

- Removed the two SurgIntent screenshots and the ANIL logo from every page, the image register and the package, at the owner's request. Layouts around them adjusted. Nothing else changed.

## 2.1.0 — 10 December 2026

Consistency and de-duplication.

- Status basis shown on every record (author, repository, or both) and archive records listed per paper with their state. Papers 4 and 5 now say that final submission checks are open; their derived-data records are flagged as unconfirmed; Paper 6 says it has not been submitted and is no longer described as zero-calibration.
- Paper 3 title follows the registry and repository. Archive count corrected from 10 to 9. The registry snapshot is in `reference/` and the build now fails if the site disagrees with it.
- Research page rebuilt: no repeated stat strip, archive table, study cards or reproduction list; Outputs is now a register with no narrative; paper pages no longer repeat the question; Translation merges two overlapping cases; About loses two repeated blocks; Home loses a repeated question and diagram.
- Overlapping text fixed on cards with text labels (SurgIntent, Translation, Research); an automated overlap check was added.
- The two Arabic device figures are now English: the block diagram redrawn as SVG, the schematic with its Arabic title and labels replaced. Values were not changed.
- MAIA and Stipendium Hungaricum dossiers updated; per-programme verification dates.
- Documents: truth ledger and open items rewritten, verification report rewritten, historical copies removed (earlier reports, two mirrors of external material, the 1.x audit report).
- `repo-patches/` holds proposed edits to the registry and a list of repository changes. Nothing was applied.

## 2.0.0 — 9 December 2026

Restructure and visual evidence.

- Home cut from about 13,800 px to about 6,300 px, with a "Start here" path (30 seconds, 3 minutes, 15 minutes) and a one-line diagram of the research.
- New page: SurgIntent (`/surgintent`), with a built / decided / still-to-prove ledger, the five levels, the work plan, two real screenshots and the foundations. Removed from the Research page.
- New page: From Research to Systems (`/translation`): four cases (open software, the muscle-tension device, MyoSim, SurgIntent) and five labelled hypotheses.
- Systems: real screenshots with a "Not shown" line each, and a MyoSim architecture diagram.
- Authors and personal contribution are separated on every paper record. Papers 4 to 6 are single-author and say nothing about supervision.
- Erasmus+ coursework shown with the official grades; "full mark" and the unverified "91%" removed; "256 people" is now "256 participant records".
- CV regenerated from the site's own content by `scripts/build-cv.py` (two pages).
- ANIL logo added to About and Home.
- Scholarship script fixed: status blocks on the dossier index pages are now rewritten on every run.
- Accessibility: map links take their names from their content; historical and superseded archive chips no longer lose contrast to opacity.
- New checks: banned wording, authorship, image register, CV wording. 1068 content checks and 1409 browser checks pass.
- New documents: truth ledger, decision log, asset register, style guide, implementation plan, links register, quality scorecard, open items, and a verification report written for this release.
- Second round: 91% restored for the device; coursework shows three names and only the Sensor Technologies grade; MyoSim's single documented run and SurgIntent's architecture and risks added; CV rebuilt in the specified order with manuscripts and statuses; claim guards for the specification's forbidden claims; font loading no longer blocks rendering; duplicate blocks removed from About and the CV page.

# Change log

## Release 1.5.0, 7 December 2026

### Language
- A line-by-line pass over the whole site in a plain first-person voice: hero, research records for Papers 1 to 6, programme texts, About, CV, Systems, Outputs, routes and page descriptions, the eight scholarship page sets and the CV PDF. Numbers, statuses and limits were left exactly as they were. Em dashes, stacked "not X but Y" constructions and abstract labels ("evidence ledger", "stated limits") were replaced by direct wording.
- Review copy: `docs/review-copy.html` renders every page and the scholarship pages in one file for proofreading.

### ANIL
- New `lab` record (Al-Andalus Neuro-Medical Innovation Lab): official researcher through the university, supervised directly by the head of the lab. Shown on Home, About and the CV (web and PDF), in the structured data of the site and on every scholarship CV page. Nothing about the lab's outputs is claimed.

### Programme II (SurgIntent)
- Added origin (rebuilt in October 2026, earlier results set aside), the three strands (training the human, teaching the robot, reading the operator's state), why this procedure, realism and physics options, headset position, measuring and validity, data and ethics, and the reference anchors (ten sources from the specification's register, with links).
- Added a short "from research to use" section: what would have to be true before any use beyond research. No commercial or market claim.

### Papers
- Papers 4 to 6: "manuscript complete, submission in preparation". P6 software DOI: version DOI 24833226.
- Scholarship CV pages: research status sentence updated for all eight programmes.

### Not run in this release
- Browser and accessibility tests (no Chromium in the build environment).

## Release 1.4.0, 6 December 2026

### Programme II rewritten from the SurgIntent Master Working Specification v1.0 (4 December 2026)
- The graduation project is now described as the specification defines it: one procedure-specific VR training platform (a bounded segment of robot-assisted laparoscopic cholecystectomy), five levels L1 to L5, a learned state-based control agent (scripted baseline, behaviour cloning, PPO only if a feasibility test passes), an adaptive coach with fading guidance, and a deterministic safety layer built around the Critical View of Safety.
- Added the specification's three experiments, the WP0 to WP7 plan and four feasibility tests, and a "built, decided, still to prove" statement (desktop Unity baseline and 117 passing Python tests exist; Unity runtime, headset, anatomy, agent and coach are not verified or not built).
- Stated plainly: the scope change on 4 December needs review by the supervisors and the ethics committee, an earlier approval is not assumed to cover it, and no participant data have been collected.
- New conceptual figure (SurgIntentMap) on the research page. The commercial-strategy section of the specification is deliberately not on the site.

### Papers
- Papers 1 to 3: submitted to journals, decisions pending (applicant's statement, 6 December).
- Papers 4 to 6: written; journal choice, final polish and submission packages in preparation. The status label reads "Manuscript complete, submission in preparation". No submission is claimed.
- P6 software archive: the version DOI cited in the manuscript (10.5281/zenodo.24833226, v1.0.1) is now the main record; the concept DOI is listed as "all versions".
- All mention of supervision is removed from the record of Programme I and from the CV. The P6 package of 4 December contains no acknowledgement of a supervisor.

### Voice
- Hero statement, programme question and Programme I description rewritten in plainer, first-person wording.

### CV
- Regenerated: graduation project, paper statuses and collaboration wording.

## Release 1.3.0, 5 December 2026

### Restructure around the programme registry
- New data file `client/src/content/programme.ts` mirrors the Human Motor Intelligence registry v2.0.0 (4 December 2026): three tracks, six studies, repositories, current, historical, superseded and upstream identifiers, evidence boundaries, cross-paper synthesis and a three-level verification path. Statuses are not duplicated there; they stay in `portfolio.ts`.
- Home: the central figure is now the programme map (six studies, three tracks, shared discipline), drawn as inline SVG and coloured from each study's status. Added the at-a-glance strip, the evidence ledger and the "what the studies show together / do not support" block.
- Research: organised by track, with each study's headline results, the ledger, the evidence boundaries, the protocol vocabulary and "how to check this programme".
- Research records: new archive panel with data, protocol, repository, DOIs, where public reproduction starts and what the study does not support.
- Outputs: new register of archives and persistent identifiers (current, historical, superseded).
- Systems and About: the HMI layer is described as a registry over independent repositories. The predecessor repository (v1.2.0, Zenodo 23406267) is shown as historical.

### Papers 4 to 6 rewritten from the final manuscripts (4 December 2026)
- P4 (five fixed decoders, OpenBMI), P5 (chance-referenced EEG, EMG and fusion, Jeong2020) and P6 (72,350 simulated episodes, 105 participants) replace the earlier draft content. The temporal-over-spectral finding, the covariance-fault finding, the fusion miscalibration finding and the "registered null" wording no longer appear, because the final manuscripts do not contain them.
- Status of P4 to P6 is "manuscript complete". No submission is claimed.
- Papers 1 to 3 remain "submitted to a journal, decision pending" on the applicant's statement.

### CV
- Public CV regenerated (two pages) with the new titles, statuses and registry link.

### Checks added
- `check-site.mjs` verifies the ten current DOIs, the superseded P2 record, the seven repository links and that no record links the predecessor repository as current.

### Not run in this release
- Browser and accessibility tests: no Chromium was available in the build environment. Run `npm run test:browser` before deploying.

## Release 1.2.0, 12 November 2026

### Research status (confirmed by the applicant on 11 November 2026)
- Papers 1 to 3: all three submitted to journals; editorial decisions pending. Papers 2 and 3 move from supervisory review to "Submitted".
- Papers 4 to 6: shown as research in progress. Final experiments to confirm the full results are running; figures on their pages are labelled provisional and the status breakdown no longer says "Complete". They are listed in the in-progress register on the Outputs page.
- Programme I status line: three studies submitted, three in their final experiments (replaces "each at its stated stage" and the interim "experimental phase complete" wording).
- Programme II, SurgIntent: the first part has started with the graduation project *Surgical Training Using Virtual Reality* (VR training of medical and dental graduates in basic robotic-surgery skills, with a trainable virtual agent). Training pathway and evaluation plan added to the research page. Field review of 4 November 2026 (34 pages, 43-source register) named; stated not to be a systematic review. Participants not recruited, no ethics approval claimed, build waits for equipment, no result claimed.

### Scholarship pages (re-verified 11 November 2026 for Saïd, DAAD, MAIA, EMAI, Eiffel)
- Saïd: closed on 30 October 2026.
- MAIA: programme site moved to maiamaster.org; Erasmus Mundus call tentatively November 2026 to February 2027.
- DAAD: country deadlines reported between 30 October and 16 November 2026; Syria not confirmed.
- Eiffel: institutional windows named; Campus France deadline 6 or 8 January 2027.
- EMAI: no 2027 call found. Bseisu, Stipendium Hungaricum and Fulbright keep their 19 October dates.
- `scholarships/status.json` accepts a per-programme `verifiedOn`.
- Fix: `apply-scholarship-status.mjs` did not update the status block of `index.html` after the first run; it now does.

### CV
- Public CV regenerated (two pages): paper statuses, EEG/fusion/control wording and graduation project updated.

### Not run in this release
- Browser and accessibility tests (`npm run test:browser`): no Chromium was available in the build environment. Run them before deploying.

## Release 1.1.0, 21 October 2026

## Content and research integrity
- Programme I named "Reliable Biosignal Decoding: Evaluation, Generalisation, and Control Utility"; SurgIntent presented as Programme II in planning.
- Paper 6 rewritten from the final manuscript; MyoSim version used (v0.1.5) recorded; Papers 4-6 linked to the Human Motor Intelligence repository and Zenodo record.
- Unsupported novelty and literature-wide wording removed from Paper 1; editorial register of the site text revised.
- Earlier SurgIntent result figures removed from the site and CV.

## Scholarship pages
- Linked official sources, programme status, deadline and verification date added to eight pages; stale update dates removed.
- `noindex` policy and `scholarships/status.json` as source of truth; six pages for programmes no longer pursued removed from the deployed site.

## CV
- Public CV reduced to two pages; birth date and telephone number removed; PDF metadata set; file renamed `Qussai_Adlbi_CV.pdf`.

## Design and accessibility
- Colour contrast corrected (coral text, status tags, scholarship page eyebrows); button text colour override fixed; link names aligned with visible text; logo decoration overlap removed; status-tag styling bug fixed.
- axe-core: no violations at 390 and 1280 px on 37 pages; no horizontal overflow at 320-1440 px.

## Performance
- Unused components and dependencies removed (510 to 120 installed packages); stylesheet 142 kB to 67 kB.

## SEO
- Per-route static HTML, canonical URLs, absolute social image, `sitemap.xml`, `robots.txt`, `noscript` summary.

## Security and privacy
- Stack traces removed from the error boundary; zoom restriction removed; no secrets or local paths in the release (checked by `npm run verify`).

## CI/CD and repository
- npm only, `npm ci`, Node 22; type check, build, content checks, browser and accessibility checks gate deployment.
- `.gitignore`, `LICENSE` (all rights reserved, placeholder decision), `THIRD_PARTY_NOTICES.md`, rewritten README.
