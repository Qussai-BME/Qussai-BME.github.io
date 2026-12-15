> Historical note: this register records the checks made between 18 September and 11 November 2026. The current reference is `CONTENT_TRUTH_LEDGER.md`.

# Claim and evidence register

Checked on 2026-10-19/20 (figures in Papers 1-6 re-compared on 2026-11-11) against the final manuscripts supplied by the applicant (EMG papers 1-3 and EEG
submission package v4 for Papers 4-6) and the Human Motor Intelligence v1.2.0 archive. "Matches manuscript" means the
figure was compared with the manuscript text. Nothing here was re-executed. All items are unpublished manuscripts:
none is peer-reviewed, and Paper 1 is the only one reported as submitted to a journal.

| Paper | Claim shown on the site | Source | Status |
|---|---|---|---|
| 1 | DB7 XGBoost 65.96% accuracy vs 27.14% macro-F1; DB2 54.64% / 21.89%; DB3 43.46% / 4.01% | Paper 1 manuscript, results | Matches manuscript |
| 1 | CNN-1D baseline 38-44 points lower; amplitude-distribution features dominate SHAP | Paper 1 manuscript | Matches manuscript |
| 1 | "LOSO is uncommon in the literature" (attributed to a survey the manuscript cites) | Paper 1 manuscript, reference [22] | Attributed claim; the percentage and "first" wording were removed (no documented search method) |
| 2 | Raw accuracy 20.7 / 11.5 / 8.9% vs chance 2.5 / 2.0 / 5.9% | Paper 2 v2 manuscript | Matches manuscript |
| 2 | Corrected CORAL: 81-90% covariance-distance reduction; +1.4 pp DB7 (adjusted p = 0.041), +1.0 pp DB2, none DB3 | Paper 2 v2 manuscript | Matches manuscript; applies to default regularisation only |
| 2 | Earlier release v1.0.0 contained CORAL errors and was superseded | Paper 2 v2 manuscript, release notes | Matches manuscript |
| 3 | 27 experiments, 657 LOSO folds; best 32.7% (DB2) and 32.2% (DB7) accuracy | Paper 3 manuscript; Zenodo 22768799 (per applicant) | Matches manuscript |
| 3 | No-GRL beats gradual-GRL on DB2 (q = 0.012, dz = -0.41); CORAL-XGBoost -8.16 pp on DB7 (q < 0.001) | Paper 3 manuscript | Matches manuscript; stated as pipeline-specific, not a replication of Paper 2 |
| 3 | DB3: LDA and XGBoost beat gradual-GRL (q < 0.05, dz 0.87-1.49); loss audit excludes optimisation failure | Paper 3 manuscript | Matches manuscript; N = 11, limited power stated |
| 4 | Macro-F1 0.596-0.636; no pairwise contrast survives Holm; effects below the minimum detectable effect | Paper 4 v4 manuscript | Matches manuscript; result is inconclusive, not equivalence |
| 4 | Temporal over spectral by 0.035 macro-F1 (p = 0.000749, dz = 0.52) | Paper 4 v4 manuscript | Exploratory |
| 4 | Covariance arm collapsed to one class in 41 of 54 subjects | Paper 4 v4 manuscript | Diagnosed implementation fault; supports no covariance conclusion |
| 5 | Macro-F1 0.081 / 0.048 / 0.075 / 0.081 (EEG, EMG, early, late); EMG-only lower, large detectable effects | Paper 5 v4 manuscript | Matches manuscript; fusion-versus-EEG question unresolved |
| 5 | EEG confidence 0.09 to 0.95 while macro-F1 falls 0.081 to 0.017 at 20% dropout | Paper 5 v4 manuscript | Exploratory |
| 6 | Registered replay 0/60 successes; oracle 0/20; 2 of 15 decoder outputs before the clock ended; 171 of 207 transitions after failure | Paper 6 v4 manuscript; HMI v1.2.0 P6_FINAL_STATUS | Matches manuscript and archive |
| 6 | Follow-up: oracle 100/100; success vs confidence-gate pass rho = 0.95 and vs accuracy rho = 0.24; gain at most 0.4 pp over floor; within-subject +5.9 pp (1.1 to 11.2) | Paper 6 v4 manuscript | Matches manuscript; simulation only |
| 6 | Results produced with MyoSim v0.1.5 (archive 0.1.5.3); follow-up executed by an autonomous software agent and re-executed on a 300-episode sample | Paper 6 v4 manuscript, change log | Stated on the site |
| All | Programme I naming and the three-part structure (evaluation, generalisation, control utility) | Editorial framing | Editorial, not a scientific claim |
| II | SurgIntent: first part started (graduation project, VR training); field review of 4 November 2026, 34 pages, 43-source register, not a systematic review; build waits for equipment; participants not recruited; no result | Field review README and register (4 Nov 2026), supervisor brief and project document (11 Nov 2026), WP0 baseline | Matches the documents' own caveats; training pathway and evaluation plan are plans, not results |
| 1-3 | Submitted to journals, editorial decision pending | Applicant's statement, 11 Nov 2026 | Stated by the applicant; journal names not shown |
| 4-6 | Research in progress; final experiments to confirm the full results are running | Applicant's statement, 11 Nov 2026 | Figures on the site come from the v4 manuscripts and are labelled provisional |

Removed from the public site because no defensible source was documented: any "first" or "novel" claim, any
literature-wide percentage, and the earlier SurgIntent result figures (WAY-EEG-GAL era), which the applicant chose to
discard.
