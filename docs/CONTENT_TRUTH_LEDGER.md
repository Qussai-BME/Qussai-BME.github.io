# Content truth ledger (release 2.1.0, 10 December 2026)

One reference for what the site says and where each claim comes from. Where two sources disagree, the row says so and the site shows the safer wording.

## How a claim is labelled

| Label | Meaning |
|---|---|
| Published | Appears in a journal. None of the six papers is. |
| Public | A repository or archive anyone can open. Not checked from the build environment for Zenodo; GitHub checked live. |
| Draft | Exists but is not public (a Zenodo record with a reserved DOI). |
| Submitted | Sent to a journal. Shown only with who says so. |
| Author-stated | You told me; no file or page confirms it. |
| Repository-stated | A README or CITATION file says it. |
| Checked | I compared it with a file, a repository or an official page, and the row says which. |

A DOI is never used as evidence of status.

## Papers

| Paper | Title shown | Status shown | Basis | Disagreement found |
|---|---|---|---|---|
| 1 | Rest-Class Metric Inflation in Zero-Calibration Cross-Subject sEMG: A Three-Database LOSO Benchmark Across Intact-Limb and Transradial Amputee Populations | Submitted, decision pending | README says under review; author confirmed 6 Dec | none |
| 2 | Cross-Subject sEMG Gesture Recognition with Reference MiniROCKET: A Multi-Seed Benchmark of Unsupervised Domain Adaptation on NinaPro DB2, DB3 and DB7 | Submitted, decision pending | Author-stated 6 Dec; README and CHANGELOG are silent | Repository does not say submitted |
| 3 | Adversarial Domain Confusion and Feature-Covariance Alignment Do Not Close the Cross-Subject Generalization Gap in Surface EMG Gesture Recognition: A Systematic Zero-Calibration LOSO Study Across Three NinaPro Cohorts | Submitted, decision pending | README says submitted (2026); author confirmed 6 Dec | The November manuscript file reads "Do Not Improve Zero-Calibration Cross-Subject Surface EMG Gesture Recognition: A Systematic LOSO Study Across Three NinaPro Cohorts". The site follows the registry and repository (4 and 8 Dec). Which title was submitted is yours to confirm. |
| 4 | Strict Zero-Calibration Cross-Subject EEG Motor-Imagery Decoding on OpenBMI: Endpoint-Specific Evaluation of Five Fixed Models | Manuscript prepared, final submission checks open | Package of 4 Dec 2026 | Registry carries an older title ("A Protocol-Transparent, Participant-Held-Out Evaluation of Five Fixed EEG Decoders") |
| 5 | Chance-Referenced Evaluation of Fixed EEG, EMG and Fusion Pipelines for Eleven-Class Cross-Subject Motor Imagery on Jeong2020 | Manuscript prepared, final submission checks open | Package of 4 Dec 2026 | Registry carries an older title ("EEG–EMG Fusion for Eleven-Class Motor Imagery on Jeong2020") |
| 6 | Decoder Accuracy Alone Does Not Determine Control Utility: A Full-Cohort EEG Replay and Emulator Study of Confidence Gating in a Simulated Pick-and-Place Controller | Manuscript complete, submission in preparation (not submitted) | Submission package of 4 Dec 2026 | none |

Final submission checks still open for Papers 4 and 5 (from `FINAL_SUBMISSION_GATE.md` in the package): author confirmations; publishing the derived-data Zenodo record (it was a draft with a reserved DOI); for P4 a source-data licence question and a privacy review; for P5 a small reproducibility patch in the repository.

"Zero-calibration" is used only for Papers 1, 3 and 4, as in the registry. Paper 2 uses unlabelled target-participant calibration repetitions. Papers 5 and 6 have their own designs and are described as cross-subject.

## Archive records

The registry (v2.0.0, 4 Dec 2026) lists 12 Zenodo records: 9 current paper records, 2 historical paper records (P2 v1.0.0, P6 v1.0.0) and the historical programme archive (v1.2.0). The stat strip says 9. Not in the registry: P6 v1.0.1 (24833226, named in the submission package; the GitHub tag v1.0.1 exists) and the registry's own archive (24850757, named in the public README and CITATION). Public access of the two derived-data records of P4 and P5 is unconfirmed. P3's registry record is v1.1 while GitHub has only the tag v1.0.0.

## Software

BioSignal-FM v4.0.3.1, MyoControl v0.5.0, MyoAdapt v2.0.0 (GitHub tag spelled `v.2.0`), MyoSim v0.1.6 and the registry v2.0.0: Checked against git tags on 10 December 2026.

## Everything else

| Claim | Source | State |
|---|---|---|
| Papers 1 to 3 co-authored with Mohamad Ayham Darwich; 4 to 6 single-author | Citation files of P2 and P3; final manuscripts of P4 to P6; P1 order assumed | Checked, except P1 order |
| Erasmus+: one semester, 12 ECTS, three courses, one grade shown | Your brief and instruction; transcript scan not machine-readable | Author-stated |
| Device graded 91% (Excellent) | Your confirmation, 9 Dec | Author-stated; report not seen |
| Device drawings | The two device drawings were updated on 16 December 2026 to remove the conflicting AD620 gain/resistor labels and the unsupported ADC-resolution label. The remaining circuit layout and component values were retained unchanged. | Updated drawings visually checked|
| ANIL: official researcher, head of lab supervises directly | Your statement, 7 Dec | Author-stated |
| SurgIntent: one procedure, five levels, 117 passing Python tests, Quest 2 not assumed to work | Master Working Specification, 4 Dec | Checked in the specification |
| Field review: 34 pages, 43 sources | Package of 4 Nov | Checked |
| MyoSim R2.3 single documented run | Specification brief | Author-supplied; flagged as one loop |
| Scholarship statuses | Official or secondary pages, see each dossier's date | Saïd, DAAD, EMAI, Eiffel 11 Nov; MAIA and Stipendium 10 Dec; Bseisu, Fulbright 19 Oct |

## Corrected in this release
P3 title; archive count (10 to 9); P4 and P5 no longer shown as ready to submit; P6 no longer "journal not chosen" and no longer described as zero-calibration; P4 to P6 derived-data records flagged; Arabic device figures replaced by English ones; SurgIntent screenshots and the ANIL logo removed at your request (11 Dec); repeated sections cut (see CHANGELOG).
