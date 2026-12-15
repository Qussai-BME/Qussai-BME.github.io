/**
 * Qussai Adlbi — public research-portfolio content registry.
 * This file is the single source of truth for the site and the on-site CV.
 * Claims are matched to the actual manuscripts, archives and project records reviewed between 2026-09-18 and 2026-11-11 (see docs/EVIDENCE_REGISTER.md).
 * Update this file first; pages and the standalone CV are written to follow it.
 */
export type ClaimStatus =
  | "PUBLISHED"
  | "RELEASED"
  | "MANUSCRIPT_SUPERVISORY_REVIEW"
  | "MANUSCRIPT_SUBMITTED"
  | "MANUSCRIPT_FINALISATION"
  | "MANUSCRIPT_GATE_OPEN"
  | "MANUSCRIPT_IN_PREPARATION"
  | "RESEARCH_IN_PROGRESS"
  | "PLANNED"
  | "RESEARCH_PROGRAMME"
  | "FUTURE_DIRECTION";

/** Separates status dimensions that a single badge conflates — used where the distinction actually matters. */
export type StatusBreakdown = {
  manuscript: string;
  supervisory: string;
  publication: string;
};

/** One Zenodo record. "current" and "historical" follow registry/outputs.json of the Human Motor Intelligence registry (v2.0.0, 4 December 2026). */
export type ArchiveRecord = {
  doi: string;
  label: string;
  version?: string;
  state: "current" | "historical";
  /** What is known about public access. Nothing here has been resolved from the build environment. */
  access: "listed" | "draft_unconfirmed" | "not_in_registry";
  note?: string;
};

export type EvidenceLevel = "public" | "archived" | "manuscript" | "in_progress" | "future";

export type PublicLink = {
  label: string;
  href: string;
  kind: "repository" | "archive" | "demo" | "profile" | "download";
};

export type ResearchProject = {
  slug: string;
  order: string;
  track: "core" | "extension";
  title: string;
  shortTitle: string;
  /** Author list exactly as on the manuscript or archive. Authors and personal contribution are shown separately. */
  authors: string;
  status: ClaimStatus;
  evidenceLevel: EvidenceLevel;
  /** Who says what the status is, and since when. Shown on the record. A status is never inferred from a DOI. */
  statusBasis: string;
  archives: ArchiveRecord[];
  question: string;
  background: string;
  method: string;
  evaluation: string;
  observation: string;
  interpretation: string;
  limitation: string;
  contribution: string[];
  next: string;
  publicLinks: PublicLink[];
  allowedClaims: string[];
  forbiddenClaims: string[];
  statusBreakdown?: StatusBreakdown;
};

export const profile = {
  name: "Qussai Adlbi",
  identity: "Biomedical Engineering Student & Emerging Researcher",
  shortFocus: "Reliable Biosignal Decoding",
  heroStatement:
    "I am a biomedical engineering student in Syria. My research asks a plain question: when a model reads movement from muscle or brain signals, how much of that holds up for a person it has never seen? I test it carefully, report what fails, and keep the code and the data open.",
  longQuestion:
    "How reliably can a person's intended movement be read from their biosignals when the model has never seen that person, and what would it take to turn that evidence into assistive systems responsibly?",
  currentFocus: "sEMG · EEG · BCI · Cross-Subject Generalisation · Reproducible Research",
  longTerm: "Neurotechnology · Adaptive Rehabilitation · Intelligent Surgical Robotics",
  email: "adlbiqussai@gmail.com",
  cityCountry: "Hama, Syria",
  cvDownload: "/cv/Qussai_Adlbi_CV.pdf",
};

export const profiles: PublicLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/qussai-adlbi-bme/", kind: "profile" },
  { label: "GitHub", href: "https://github.com/Qussai-BME", kind: "profile" },
  { label: "ORCID", href: "https://orcid.org/0009-0000-7667-1992", kind: "profile" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=nKaW0H4AAAAJ&hl=en", kind: "profile" },
  { label: "ResearchGate", href: "https://www.researchgate.net/profile/Qussai-Adlbi", kind: "profile" },
];

export const statusMeta: Record<ClaimStatus, { label: string; tone: "review" | "open" | "gate" | "validated" }> = {
  PUBLISHED: { label: "Published", tone: "validated" },
  RELEASED: { label: "Released", tone: "open" },
  MANUSCRIPT_SUPERVISORY_REVIEW: { label: "Manuscript, with a reviewer", tone: "review" },
  MANUSCRIPT_SUBMITTED: { label: "Submitted to a journal, decision pending", tone: "review" },
  MANUSCRIPT_FINALISATION: { label: "Manuscript complete, submission in preparation", tone: "review" },
  MANUSCRIPT_GATE_OPEN: { label: "Manuscript prepared, final submission checks open", tone: "review" },
  MANUSCRIPT_IN_PREPARATION: { label: "Manuscript in preparation", tone: "review" },
  RESEARCH_IN_PROGRESS: { label: "Research in Progress", tone: "gate" },
  PLANNED: { label: "Planned", tone: "gate" },
  RESEARCH_PROGRAMME: { label: "Research Programme", tone: "validated" },
  FUTURE_DIRECTION: { label: "Future Direction", tone: "gate" },
};

export const researchProjects: ResearchProject[] = [
  {
    slug: "metric-integrity",
    order: "01",
    authors: "Qussai Adlbi and Mohamad Ayham Darwich",
    track: "core",
    title: "Rest-Class Metric Inflation in Zero-Calibration Cross-Subject sEMG: A Three-Database LOSO Benchmark Across Intact-Limb and Transradial Amputee Populations",
    shortTitle: "Metric Integrity",
    status: "MANUSCRIPT_SUBMITTED",
    evidenceLevel: "manuscript",
    statusBasis: "The repository README reports the manuscript as under review, and the author confirmed on 6 December 2026 that it has been submitted. No journal decision has been recorded.",
    archives: [
      { doi: "10.5281/zenodo.21940345", label: "Code, results and figures archive", state: "current", access: "listed" }
    ],
    question: "When most of the windows in a sEMG recording are rest, does a headline accuracy overstate how well a model reads movement from a new person? And does the same thing happen with people who have lost a hand?",
    background: "Most cross-subject sEMG studies report one overall accuracy. Strict leave-one-subject-out testing is rare (the survey cited in my manuscript puts it below 10% of published work). When most windows are rest, a model can score well overall while barely recognising any gesture. I wanted to run one strict protocol on able-bodied people and on transradial amputees in the same benchmark.",
    method: "I used strict leave-one-subject-out validation on three NinaPro databases: DB2 (40 intact-limb people), DB3 (11 transradial amputees) and DB7 (22 people, mixed). Each model saw 420 hand-crafted features, picked from 678 inside every training fold. I compared four classical classifiers and a plain CNN-1D baseline, all on CPU, with no calibration data from the held-out person.",
    evaluation: "73 people in total. I used Friedman tests with Nemenyi post-hoc comparisons, Cohen's d and SHAP attributions, and computed everything from the training people only.",
    observation: "On DB7, XGBoost reached 65.96% accuracy but only 27.14% macro-F1. On DB2 the figures were 54.64% and 21.89%, and on DB3 43.46% and 4.01%. In other words, the models recognised active gestures far worse than the accuracy suggests. The plain CNN-1D, with no transfer learning or pretraining, trailed by 38 to 44 percentage points, so in this setting most of the signal that carried over between people sat in the hand-crafted features. SHAP pointed to amplitude-distribution features as the main cross-subject signal in all three groups.",
    interpretation: "An overall accuracy is not a statement about decoding intended movement. On DB3 the gap between 43.46% accuracy and 4.01% macro-F1 is very large. I think a benchmark has to report a measure that reflects what control needs before anyone compares adaptation methods or new architectures.",
    limitation: "This is a computational study of three databases under one fixed protocol. It does not show clinical validity, it does not show that hand-crafted features beat deep learning in general, and it says nothing about rest-class proportions outside these three cohorts.",
    contribution: ["I designed and built the strict LOSO benchmark across three NinaPro databases (73 people)", "I documented the gap between accuracy and macro-F1 in transradial amputees", "I ran a cross-database SHAP analysis to find feature groups that stay stable across people", "I archived the pipeline as open research software"],
    next: "Submitted to a journal; an editorial decision is pending.",
    publicLinks: [
      { label: "GitHub repository", href: "https://github.com/Qussai-BME/sEMG-Zero-Calibration-LOSO-Benchmark", kind: "repository" },
      { label: "Zenodo archive", href: "https://zenodo.org/records/21940345", kind: "archive" },
      { label: "Interactive analysis app", href: "https://emg-analysis-engine-qussai-adlbi.streamlit.app/", kind: "demo" },
      { label: "Programme registry (HMI v2.0.0)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", kind: "repository" },
    ],
    allowedClaims: ["Archived strict LOSO benchmark", "Manuscript submitted, under journal review", "Protocol-specific metric-integrity finding across three databases"],
    forbiddenClaims: ["Published paper", "Accepted manuscript", "Peer-reviewed", "Clinical validation", "General claim against deep learning"],
  },
  {
    slug: "minirocket-domain-shift",
    order: "02",
    authors: "Qussai Adlbi and Mohamad Ayham Darwich",
    track: "core",
    title: "Cross-Subject sEMG Gesture Recognition with Reference MiniROCKET: A Multi-Seed Benchmark of Unsupervised Domain Adaptation on NinaPro DB2, DB3 and DB7",
    shortTitle: "Domain-Adaptation Benchmark",
    status: "MANUSCRIPT_SUBMITTED",
    evidenceLevel: "manuscript",
    statusBasis: "Stated by the author on 6 December 2026. The repository README and CHANGELOG do not yet say that the manuscript was submitted.",
    archives: [
      { doi: "10.5281/zenodo.23136515", label: "Software and results archive", version: "2.0.0", state: "current", access: "listed" },
      { doi: "10.5281/zenodo.21940501", label: "Earlier software archive", version: "1.0.0", state: "historical", access: "listed", note: "Superseded. Its numbers and conclusions are not current evidence." }
    ],
    question: "What do classical alignment methods (CORAL, TCA and Subspace Alignment) add to a reference MiniROCKET representation when a new person is tested under a strict protocol? And if a method shrinks the mismatch between people, does recognition improve too?",
    background: "Closed-form alignment suits myoelectric control: it needs no labels and no gradient training. But how much it helps depends on the features it is applied to. I kept this study narrow on purpose. I asked what these methods do to one reference representation when the data used for adaptation and the data used for testing come from separate repetitions, the metrics are compared with chance, and everything is repeated over five seeds. An earlier release of my pipeline (v1.0.0) had errors in the CORAL implementation and has been superseded. Everything reported here comes from the corrected version.",
    method: "I used reference multivariate MiniROCKET (10,000 kernels, 9,996 features) with a ridge classifier on NinaPro DB2 (40 intact-limb people), DB3 (11 transradial amputees) and DB7 (22 mixed). That gives 73 held-out people, five seeds and 1,825 method–fold–seed evaluations. I compared no adaptation (Raw) with CORAL, TCA and Subspace Alignment. The three methods used unlabelled calibration repetitions from the target person and were scored on different repetitions. Each fold trained on a capped pool of other people.",
    evaluation: "At the person level I used Friedman tests with Holm–Šidák-corrected paired Wilcoxon comparisons on accuracy, balanced accuracy and macro-F1, with bootstrap intervals and dz. I checked CORAL on synthetic Gaussian data and audited the covariance distance on held-out data in all 365 real fold–seed evaluations. On DB7 I also ran a descriptive single-seed sweep of CORAL regularisation and of the TCA and SA dimension, without using any target label.",
    observation: "Without adaptation, accuracy for a new person was 20.7% on DB7, 11.5% on DB2 and 8.9% on DB3, against chance levels of 2.5%, 2.0% and 5.9%. On DB3 that is only 1.5 times chance. The corrected CORAL cut the covariance distance between source and target by 81 to 90% in every evaluation. At its pre-specified default setting, though, it raised accuracy by only 1.4 points on DB7 (adjusted p = 0.041) and 1.0 on DB2, and by nothing detectable on DB3. Macro-F1 rose more (+2.5 and +1.8 points), alongside a flatter spread of predicted classes. TCA gave no significant accuracy gain, and Subspace Alignment lowered accuracy by 2.7 to 13.0 points.",
    interpretation: "Aligning second-order statistics removed most of the measured mismatch and little of the error, so a smaller mismatch is not enough to predict better recognition. My manuscript offers four possible explanations (class-conditional shift, prior correction, covariance conditioning and regularisation, and dimension reduction in TCA and SA) and says plainly that I did not test any of them directly. The sweep hints that stronger regularisation may help, so the conclusion is about CORAL at its default setting, not about the method in general.",
    limitation: "This is not full LOSO. Each fold trained on a capped, ID-ordered pool of 10 to 11 other people, so the accuracies show what happened under this protocol, not a ceiling for the representation. I did not test per-subject normalisation or a prior-correction control, the regularisation sweep used one seed on DB7 only, and DB3 has little statistical power. The results are offline classification results. They say nothing about closed-loop or clinical performance.",
    contribution: ["I designed the multi-seed, person-level benchmark across three NinaPro populations, with adaptation and test data kept in separate repetitions", "I found and fixed two implementation errors in the CORAL transform, then checked the fix on synthetic data and in all 365 real fold–seed evaluations", "I reported the full set of results (per-person metrics, per-class F1, confusion matrices and effect sizes) together with an account of what changed since the earlier release", "I archived the corrected pipeline and every reported number as open research software (release v2.0.0)"],
    next: "Submitted for peer review; the editor's decision is pending.",
    publicLinks: [
      { label: "GitHub repository", href: "https://github.com/Qussai-BME/MiniROCKET-sEMG-CrossSubject-DomainAdaptation", kind: "repository" },
      { label: "Zenodo archive (v2.0.0)", href: "https://zenodo.org/records/23136515", kind: "archive" },
      { label: "Programme registry (HMI v2.0.0)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", kind: "repository" },
    ],
    allowedClaims: ["Revised manuscript submitted to a journal, editorial decision pending", "Corrected, multi-seed benchmark of three classical alignment methods on one MiniROCKET representation", "Modest, metric- and population-dependent CORAL gains at default regularisation"],
    forbiddenClaims: ["Peer-reviewed publication", "Domain adaptation fails", "Domain adaptation is effective", "A tested mechanism for the small CORAL gain", "State-of-the-art result"],
  },
  {
    slug: "lite-dan",
    order: "03",
    authors: "Qussai Adlbi and Mohamad Ayham Darwich",
    track: "core",
    title: "Adversarial Domain Confusion and Feature-Covariance Alignment Do Not Close the Cross-Subject Generalization Gap in Surface EMG Gesture Recognition: A Systematic Zero-Calibration LOSO Study Across Three NinaPro Cohorts",
    shortTitle: "Adversarial Adaptation Test",
    status: "MANUSCRIPT_SUBMITTED",
    evidenceLevel: "manuscript",
    statusBasis: "The repository README says the manuscript was submitted for publication in 2026, and the author confirmed this on 6 December 2026. No journal decision has been recorded.",
    archives: [
      { doi: "10.5281/zenodo.22768799", label: "Protocol, code and results archive", version: "1.1", state: "current", access: "listed" }
    ],
    question: "Can adversarial domain confusion close the cross-subject sEMG gap that classical alignment left open in Paper 2, under strict zero-calibration testing on able-bodied, amputee and mixed groups?",
    background: "In Paper 2, classical alignment (CORAL, TCA and Subspace Alignment) gave at most a small gain on a MiniROCKET representation: about one percentage point for CORAL on two of the three cohorts. I did not yet know whether that small benefit belongs to classical, non-adversarial methods and to that representation, or whether adversarial domain confusion on a conventional hand-crafted representation behaves differently.",
    method: "Nine conditions: three classical baselines (LDA, Random Forest and XGBoost), source-only CORAL applied to XGBoost, and five variants of Lite-DAN, my lightweight adversarial network (a gradual gradient-reversal schedule, three fixed adversarial strengths, and a version with the adversarial part removed). All were tested under strict zero-calibration LOSO on NinaPro DB2 (40 intact-limb people), DB3 (11 transradial amputees) and DB7 (22 mixed). A shared 618-dimensional set of hand-crafted time, autoregressive, histogram, Hjorth and frequency features was cut to 308 inside each training fold by an ANOVA F-test. In total that was 27 experiments and 657 LOSO model fits.",
    evaluation: "Before looking at any result I specified six primary comparisons (adversarial against no adversarial, and CORAL against unaligned, on each cohort) and six bounded exploratory comparisons against the two strongest classical baselines on each cohort. All twelve used paired Wilcoxon signed-rank tests under one Benjamini–Hochberg correction, reported with rank-biserial correlation and Cohen's dz. I also audited the training loss fold by fold, to make sure that a result below baseline was not simply an optimisation failure.",
    observation: "The best zero-calibration condition reached 32.7% accuracy (macro-F1 13.7%) on DB2 and 32.2% (15.8%) on DB7. Removing the adversarial signal matched the gradual-GRL version on DB3 and DB7 and did better on DB2 (q = 0.012, dz = −0.41). The adversarial signal was never significantly better than leaving it out. The adversarial models trained 4 to 6 times faster than the XGBoost-family baselines they matched or beat on those two cohorts. Source-only CORAL on XGBoost lowered accuracy on DB7 by 8.16 points (q < 0.001, dz = −0.93). That belongs to this pipeline and differs from the small gain CORAL gave on MiniROCKET features in Paper 2, so I do not treat it as a replication. On DB3, LDA and XGBoost beat the gradual-GRL model (q < 0.05, dz = 0.87 to 1.49), and every other Lite-DAN variant was numerically lower. The loss audit found no optimisation failure behind this. Which people were hard to decode was remarkably consistent across all nine approaches (mean pairwise Spearman r = 0.65 to 0.80).",
    interpretation: "Neither family of adaptation I tested closes the cross-subject sEMG gap. Classical alignment (Paper 2) gives a small gain that depends on the group, and adversarial domain confusion (this study) gives no reproducible benefit. Some settings make accuracy worse. The reversal in the amputee group, which the audit ruled out as an optimisation effect, and the fact that the same people are hard for every method, both suggest that part of the gap depends on the person in a way that aligning representations does not touch.",
    limitation: "I tested one hand-crafted representation and one lightweight adversarial architecture. A larger encoder on the raw signal, or a different adversarial formulation, is untested. I capped training at 2,500 windows per person to keep 657 fits feasible on CPU-only hardware. DB3 has only 11 people, which limits power for that group, although the effects were large and consistent across all 11 folds. I used three NinaPro cohorts out of ten or more, and limited the statistics to twelve pre-specified comparisons, not every pairwise contrast among the nine conditions.",
    contribution: ["I designed and ran a multi-cohort, zero-calibration LOSO test of adversarial domain confusion for sEMG (27 experiments, 657 fits)", "I showed that the strength of the adversarial signal gave no reproducible benefit on any cohort", "I documented that source-only CORAL lowered mixed-cohort accuracy in this pipeline, and why that does not replicate Paper 2", "I ruled out optimisation failure as the cause of the amputee-cohort reversal with a fold-by-fold loss audit", "I archived the experiment registry, all 657 per-fold results and the analysis code as open research software"],
    next: "With the journal editor, who has not yet decided.",
    publicLinks: [
      { label: "GitHub repository", href: "https://github.com/Qussai-BME/LiteDAN-cross-subject-sEMG", kind: "repository" },
      { label: "Zenodo archive", href: "https://zenodo.org/records/22768799", kind: "archive" },
      { label: "Programme registry (HMI v2.0.0)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", kind: "repository" },
    ],
    allowedClaims: ["Manuscript submitted to a journal, editorial decision pending", "Negative evidence, within the evaluated protocols, for adversarial domain confusion across three cohorts, alongside the small classical-alignment gains of Paper 2", "657-fold, three-cohort zero-calibration LOSO evaluation"],
    forbiddenClaims: ["Published paper", "Peer-reviewed", "Accepted manuscript", "Domain adaptation improves cross-subject accuracy", "General claim against all domain adaptation"],
  },
  {
    slug: "eeg-evaluation",
    order: "04",
    authors: "Qussai Adlbi",
    track: "extension",
    title: "Strict Zero-Calibration Cross-Subject EEG Motor-Imagery Decoding on OpenBMI: Endpoint-Specific Evaluation of Five Fixed Models",
    shortTitle: "EEG Extension",
    status: "MANUSCRIPT_GATE_OPEN",
    evidenceLevel: "manuscript",
    statusBasis: "Manuscript, supplement and cover letter were prepared on 4 December 2026. The final submission check is still open: author confirmations, publishing the derived-data record, a source-data licence question and a privacy review. The repository does not state that a manuscript was submitted.",
    archives: [
      { doi: "10.5281/zenodo.24834663", label: "Software archive", version: "1.0.2", state: "current", access: "listed" },
      { doi: "10.5281/zenodo.24835790", label: "Derived predictions and statistics", version: "1.0.2", state: "current", access: "draft_unconfirmed", note: "This record was a draft with a reserved DOI on 4 December 2026. Public access has not been confirmed." }
    ],
    question: "When a fixed EEG decoder meets someone who gave no calibration or training data at all, how well can it be expected to do, and how much does that depend on the metric and on the person?",
    background: "Papers on subject-independent motor-imagery decoding use 'calibration-free' to mean several different things, so their numbers are hard to compare. This study does not try to set a record. I fixed one protocol on a public dataset of 54 people and made every choice about data handling, leakage control, modelling and statistics something a reader can inspect.",
    method: "I compared five decoders chosen in advance (logistic regression, shrinkage LDA, spectral logistic regression, a linear SVM and a small CNN–TCN) on left-versus-right-hand motor imagery from the OpenBMI dataset (54 people, NEMAR derivative nm000338), under strict leave-one-subject-out validation. Nothing from the held-out person was used for fitting, scaling, selection, calibration or adaptation.",
    evaluation: "Macro-F1 was the main outcome, with balanced accuracy as a secondary, exploratory one. I used a Friedman test, Holm-adjusted pairwise comparisons, bootstrap intervals, Cohen's dz and a post hoc estimate of the smallest effect the design could confirm. A separately written script re-derived the whole analysis from 54,000 saved trial-level predictions.",
    observation: "Mean macro-F1 ranged from 0.597 to 0.636. The Friedman test was significant (p = 0.0091), but no pairwise macro-F1 difference survived Holm correction (smallest adjusted p = 0.1095). On the secondary balanced-accuracy outcome (0.608 to 0.667), the small CNN–TCN came out ahead of each of the other four after correction (dz 0.51 to 0.73). My manuscript presents that as a secondary finding, not a confirmed ranking. The person mattered most: a descriptive breakdown put 83.5% of the macro-F1 variance on the participant and 1.3% on the model. Depending on the model, 16 to 25 people did not reach the one-sided binomial threshold of 113 correct trials out of 200.",
    interpretation: "The point of this study is the evaluation, not a winner. How well a decoder does depends on which outcome you pick, and it varies enormously from person to person. A null result on the main outcome fits limited sensitivity as well as it fits equivalence.",
    limitation: "One healthy group, a left/right task and a deliberately small family of models. The numbers are not ranked against other datasets and do not rule out gains from domain generalisation, Riemannian or few-shot methods. Public reproduction starts from the saved predictions, so raw preprocessing, feature extraction and model fitting are not rerun. The 113/200 threshold is a descriptive screen, not a diagnosis of BCI illiteracy.",
    contribution: ["I fixed one strict protocol and applied it to five decoders on a public cohort of 54 people", "I reported the main and secondary outcomes separately, with corrected inference and effect sizes", "I added a sensitivity analysis that separates 'no difference' from 'a design too small to tell'", "I broke the variance down to show how much of the spread lies between people and how much between models", "I released a one-command statistical re-analysis from the saved predictions, plus a separately written re-derivation"],
    next: "The manuscript, supplement and cover letter exist. Before submitting I have to confirm the author details, publish the derived-data record, settle a source-data licence question and finish a privacy review. No journal has been chosen.",
    publicLinks: [
      { label: "P4 repository", href: "https://github.com/Qussai-BME/P4-OpenBMI-Research", kind: "repository" },
      { label: "Software archive (Zenodo, v1.0.2)", href: "https://doi.org/10.5281/zenodo.24834663", kind: "archive" },
      { label: "Derived predictions and statistics (Zenodo, v1.0.2)", href: "https://doi.org/10.5281/zenodo.24835790", kind: "archive" },
      { label: "Source data: OpenBMI NEMAR derivative", href: "https://doi.org/10.82901/nemar.nm000338", kind: "archive" },
      { label: "Programme registry (HMI v2.0.0)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", kind: "repository" },
    ],
    allowedClaims: ["Strict participant-held-out evaluation of five fixed decoders on 54 OpenBMI participants", "No pairwise macro-F1 contrast confirmed after Holm correction", "Secondary-endpoint advantage of the compact CNN–TCN on balanced accuracy, reported as secondary"],
    forbiddenClaims: ["Published EEG paper", "A confirmed model ranking on macro-F1", "Raw-EEG-to-prediction reproduction", "BCI illiteracy diagnosis", "Clinical readiness"],
  },
  {
    slug: "transparent-eeg-emg-fusion",
    order: "05",
    authors: "Qussai Adlbi",
    track: "extension",
    title: "Chance-Referenced Evaluation of Fixed EEG, EMG and Fusion Pipelines for Eleven-Class Cross-Subject Motor Imagery on Jeong2020",
    shortTitle: "EEG–EMG Fusion",
    status: "MANUSCRIPT_GATE_OPEN",
    evidenceLevel: "manuscript",
    statusBasis: "Manuscript, supplement and cover letter were prepared on 4 December 2026. The final submission check is still open: author confirmations, publishing the derived-data record and a small reproducibility patch for the repository. The repository does not state that a manuscript was submitted.",
    archives: [
      { doi: "10.5281/zenodo.24834683", label: "Software archive", version: "1.0.1", state: "current", access: "listed" },
      { doi: "10.5281/zenodo.24835533", label: "Derived features, predictions and statistics", version: "1.0.1", state: "current", access: "draft_unconfirmed", note: "This record was a draft with a reserved DOI on 4 December 2026. Public access has not been confirmed." }
    ],
    question: "Does simple, fixed EEG–EMG fusion improve cross-subject decoding of eleven upper-limb motor-imagery classes once every pipeline is compared with chance?",
    background: "People often expect fusion to help because EEG and EMG carry different information, but recording both does not guarantee a gain. Reported fusion benefits come from different tasks, calibration, class subsets or searched architectures. So I asked a narrow question under strict held-out-person conditions and said what floor each pipeline has to beat.",
    method: "Four fixed linear-discriminant pipelines (EEG-only, EMG-only, early fusion and late fusion) on 24 people from the Jeong2020 dataset (NEMAR derivative nm000311): eleven classes, 550 trials per person, strict leave-one-subject-out validation. The source lists 25 participants. I analysed 24 because of a documented source-availability limitation. Nothing from the held-out person was used for scaling, feature selection, calibration or model selection.",
    evaluation: "Macro-F1 was the main outcome. I first compared each pipeline with a stratified-dummy reference (0.0905) and a majority-class floor (0.0152), and then with each other through a Friedman test and Holm-adjusted comparisons. Accuracy against uniform chance (1/11), effect sizes and a sensitivity analysis were added after the fact. Anyone can rerun the scaling and LDA stage from 24 verified feature caches.",
    observation: "Mean macro-F1 was 0.081 for EEG-only, 0.075 for early fusion, 0.081 for late fusion and 0.048 for EMG-only. All four were below the 0.0905 dummy reference. Neither fusion pipeline beat EEG-only after Holm correction. In the post hoc accuracy view, the EEG-containing pipelines reached 11.3 to 11.4% against 9.09% for uniform chance (Holm-adjusted p = 0.0062), and EMG-only reached 9.54% (p = 0.241). The overall difference came from the low EMG-only result.",
    interpretation: "Pipelines this close to the floor cannot show what fusion would add to a stronger decoder. So the missing gain describes this baseline, not fusion in general. Where fusion has been reported to help, it was often for robustness when a signal degrades, and a held-out-person comparison does not test that.",
    limitation: "Twenty-four healthy, right-handed people who had not used a BCI before, motor imagery only, hand-crafted features, fixed LDA, no hyperparameter search, no adaptation to the target and no learned fusion. The design is not sensitive to effects this small, so a non-significant difference is not evidence of equivalence. Eleven-class macro-F1 cannot be compared with binary or class-subset scores in other papers. The step from raw recordings to features is not reproduced publicly.",
    contribution: ["I defined a four-pipeline fusion comparison under the programme's strict leave-one-subject-out protocol", "I compared every pipeline with a stratified-dummy reference and a majority-class floor before comparing pipelines with each other", "I reported effect sizes and a sensitivity analysis so that a null result is not read as equivalence", "I documented the 24-of-25 cohort limitation instead of hiding it", "I released a path from checksummed feature caches to models, predictions and statistics that others can rerun"],
    next: "The manuscript, supplement and cover letter exist. Before submitting I have to confirm the author details, publish the derived-data record and add a small reproducibility patch to the repository. No journal has been chosen.",
    publicLinks: [
      { label: "P5 repository", href: "https://github.com/Qussai-BME/P5-Jeong2020-EEG-EMG-Research", kind: "repository" },
      { label: "Software archive (Zenodo, v1.0.1)", href: "https://doi.org/10.5281/zenodo.24834683", kind: "archive" },
      { label: "Derived caches, predictions and statistics (Zenodo, v1.0.1)", href: "https://doi.org/10.5281/zenodo.24835533", kind: "archive" },
      { label: "Source data: Jeong2020 NEMAR derivative", href: "https://doi.org/10.82901/nemar.nm000311", kind: "archive" },
      { label: "Programme registry (HMI v2.0.0)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", kind: "repository" },
    ],
    allowedClaims: ["Strict 24-participant evaluation of four fixed pipelines in eleven-class motor imagery", "No fusion gain over EEG-only after Holm correction in this design", "All four macro-F1 means below the stratified-dummy reference"],
    forbiddenClaims: ["Fusion is ineffective in general", "EMG carries no information", "Raw-recording-to-feature reproduction", "Equivalence of the pipelines", "Online or clinical BCI claim"],
  },
  {
    slug: "control-utility",
    order: "06",
    authors: "Qussai Adlbi",
    track: "extension",
    title: "Decoder Accuracy Alone Does Not Determine Control Utility: A Full-Cohort EEG Replay and Emulator Study of Confidence Gating in a Simulated Pick-and-Place Controller",
    shortTitle: "Control Utility",
    status: "MANUSCRIPT_FINALISATION",
    evidenceLevel: "manuscript",
    statusBasis: "The manuscript and a submission package were prepared on 4 December 2026. It has not been submitted, and the repository does not state a manuscript status.",
    archives: [
      { doi: "10.5281/zenodo.24759804", label: "Software archive, all versions (concept DOI)", state: "current", access: "listed" },
      { doi: "10.5281/zenodo.24833226", label: "Software archive", version: "1.0.1", state: "current", access: "not_in_registry", note: "Named in the submission package." },
      { doi: "10.5281/zenodo.24759805", label: "Earlier software archive", version: "1.0.0", state: "historical", access: "listed", note: "Replaced by v1.0.1." },
      { doi: "10.5281/zenodo.24761201", label: "Derived data and provenance", state: "current", access: "listed" }
    ],
    question: "Does offline decoder accuracy predict what happens when a decoder drives a simulated controller, or do confidence gating and the definition of success change the picture?",
    background: "Offline accuracy is the usual yardstick, but between a decoder and a command there are confidence gates, confirmation steps and task logic that can weaken, saturate or even reverse the link. To test that chain fairly you need an endpoint the system can actually reach, an oracle ceiling, chance floors and a count of false actions. An earlier interface format with a sparse-cadence defect was reproduced by one of my controls, which is why I redesigned the interface.",
    method: "Four cross-subject EEG decoders (band power, band-pair, CSP with shrinkage LDA and tangent space) and a within-subject reference decoder, on PhysioNet EEGMMIDB. 105 of 109 participants passed protocol-defined quality control. The decoders' outputs drive a deterministic MuJoCo pick-and-place simulator whose cue-correct endpoint separates correct grasps from false ones. The 72,350 episodes analysed come from three arms: a 54-cell emulator (27,000), replay of real decoder outputs with sample-and-hold (19,750), and an exploratory 128-cell controller-sensitivity arm (25,600).",
    evaluation: "I froze the protocol with a hash before the campaign, which is an internal freeze and not an entry in an external registry. The main emulator claims, the inference on real decoders (binomial GEE clustered by participant) and the exploratory sensitivity analyses are kept apart in a claim–evidence matrix, and analyses added after the results were known are labelled post hoc.",
    observation: "An oracle stream completed 100 of 100 episodes and a calibrated chance stream 0 of 100. In the emulator, calibrated success rose with nominal accuracy (logistic slope 14.80, 95% CI 13.95 to 15.64), and an over-confident chance-level stream still succeeded in 23.0% of episodes. Real cross-subject decoders reached balanced accuracy between 0.530 and 0.597, yet their cue-correct success ranged from 0 to 22.54%. The decoder that completed the most tasks (D4 raw, 66.48%) also made false grasps in 43.94% of episodes. Platt scaling often reduced false grasps, at the price of more misses.",
    interpretation: "Success followed how often a decoder's confidence cleared the gate, not how accurate the decoder was. Counting completed tasks alone can reward false actions, so the endpoint has to tell correct grasps from false ones, and calibrated confidence is not automatically an improvement in usefulness.",
    limitation: "This is deterministic simulation with sample-and-hold replay of binary motor imagery. Rest is set by the cue and not decoded. It is not an online BCI, not a physical or surgical robot, and it makes no clinical or safety claim. The best cross-subject decoder reached only 0.597 balanced accuracy, so higher accuracies are covered by emulation alone, and the within-subject reference cannot be ranked against the cross-subject decoders. The sensitivity arm is exploratory and I do not claim a best controller. Reproducibility is partial: nobody has rerun the whole thing from the raw recordings.",
    contribution: ["I designed an episode-level simulated interface with a reachable, cue-correct endpoint, an oracle ceiling and chance floors", "I mapped how accuracy, confidence calibration and persistence interact in a controlled emulator", "I replayed real cross-subject EEG decoders from 105 participants, with inference clustered by participant", "I separated task completion from cue-correct success and counted false grasps", "I sealed an episode-to-epoch mapping and provenance record for the 72,350-episode analysis set"],
    next: "The manuscript, highlights, appendix and cover letter were prepared on 4 December 2026 as a submission package. It has not been submitted.",
    publicLinks: [
      { label: "P6 repository", href: "https://github.com/Qussai-BME/P6-EEGMMIDB-Research", kind: "repository" },
      { label: "Software archive (Zenodo, v1.0.1)", href: "https://doi.org/10.5281/zenodo.24833226", kind: "archive" },
      { label: "Derived data and provenance (Zenodo)", href: "https://doi.org/10.5281/zenodo.24761201", kind: "archive" },
      { label: "Source data: PhysioNet EEGMMIDB", href: "https://doi.org/10.13026/C28G6P", kind: "archive" },
      { label: "Programme registry (HMI v2.0.0)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", kind: "repository" },
    ],
    allowedClaims: ["Decoder accuracy alone did not describe simulated control utility", "Confidence-gate passage shaped execution in sample-and-hold replay", "Higher task completion came with a higher false-grasp rate"],
    forbiddenClaims: ["Real-time or online EEG control", "Physical-robot or surgical-robot control", "Clinical or prosthetic efficacy", "Direct comparison of the within-subject reference with the cross-subject decoders", "A controller optimum"],
  },
];

export const softwareResources = [
  {
    id: "benchmark",
    title: "sEMG Zero-Calibration LOSO Benchmark",
    role: "Measuring",
    status: "RELEASED" as ClaimStatus,
    description: "The code and results of my first study: a strict, zero-calibration test of sEMG decoders on three NinaPro databases.",
    links: researchProjects[0].publicLinks,
  },
  {
    id: "minirocket",
    title: "MiniROCKET Cross-Subject Domain Adaptation",
    role: "Representation and adaptation",
    status: "RELEASED" as ClaimStatus,
    description: "The code and analysis behind my corrected, multi-seed MiniROCKET domain-adaptation benchmark (release v2.0.0).",
    links: researchProjects[1].publicLinks,
  },
  {
    id: "myocontrol",
    title: "MyoControl",
    version: "v0.5.0",
    role: "Analysis and explainability",
    status: "RELEASED" as ClaimStatus,
    description: "A platform for inspecting EMG analyses and supporting control experiments. It is public research software, not clinical software.",
    links: [
      { label: "Repository", href: "https://github.com/Qussai-BME/myocontrol", kind: "repository" as const },
      { label: "Zenodo archive", href: "https://zenodo.org/records/21940052", kind: "archive" as const },
      { label: "Live link", href: "https://myocontrol-qussai-bme.streamlit.app/", kind: "demo" as const },
    ],
  },
  {
    id: "myoadapt",
    title: "MyoAdapt",
    version: "v2.0.0",
    role: "Cross-subject adaptation",
    status: "RELEASED" as ClaimStatus,
    description: "Open research infrastructure for cross-subject sEMG experiments and reproducible evaluation. It is not a medical device.",
    links: [
      { label: "Repository", href: "https://github.com/Qussai-BME/MyoAdapt", kind: "repository" as const },
      { label: "Zenodo archive", href: "https://zenodo.org/records/22096284", kind: "archive" as const },
      { label: "Live link", href: "https://myoadapt-qussai-bme.streamlit.app/", kind: "demo" as const },
    ],
  },
  {
    id: "myosim",
    title: "MyoSim",
    version: "v0.1.6",
    role: "Simulation and provenance",
    status: "RELEASED" as ClaimStatus,
    description: "A non-clinical simulation that replays decoded intent deterministically and shows the simulated action. It has a hash-verified path for recorded data and an optional hardware-twin actuator model.",
    links: [
      { label: "Repository", href: "https://github.com/Qussai-BME/MyoSim", kind: "repository" as const },
      { label: "Zenodo archive", href: "https://zenodo.org/records/23418560", kind: "archive" as const },
      { label: "Live link", href: "https://myosim-qussai-bme.streamlit.app/", kind: "demo" as const },
    ],
  },
  {
    id: "biosignal-fm",
    title: "BioSignal-FM",
    version: "v4.0.3.1",
    role: "Representation learning, long term",
    status: "RELEASED" as ClaimStatus,
    description: "An open architecture and analysis framework for learning representations of surface biosignals. The transfer ideas it proposes have not been validated.",
    links: [
      { label: "Repository", href: "https://github.com/Qussai-BME/BioSignal-FM", kind: "repository" as const },
      { label: "Zenodo archive", href: "https://zenodo.org/records/22276347", kind: "archive" as const },
      { label: "Live link", href: "https://biosignal-fm-qussai-bme.streamlit.app/", kind: "demo" as const },
    ],
  },
];

export const researchStages = [
  ["01", "Measure", "See what a single accuracy number hides.", "Accuracy of 43% to 66% sat beside macro-F1 of 4% to 27% in three sEMG groups."],
  ["02", "Understand", "Find out what classical alignment really does to one fixed representation.", "CORAL removed over 80% of the measured mismatch between people and gained about one point of accuracy."],
  ["03", "Test", "Ask whether a learned approach closes the gap that classical alignment leaves.", "Adversarial training in my Lite-DAN model gave no reliable benefit over 657 model fits on three cohorts."],
  ["04", "Extend", "Apply the same strict protocol to a new signal, EEG, and say how much the sample could detect.", "Five decoders on 54 people: hard to tell apart, and 83.5% of the variation came from the person, not the model."],
  ["05", "Compare", "Ask whether adding EMG to EEG earns its extra complexity, with every pipeline compared against chance.", "With 24 people and eleven movements, fusion did not beat EEG alone, and all four pipelines sat close to chance."],
  ["06", "Connect", "Ask whether a more accurate decoder gives better control, and whether the test is fair.", "In 72,350 simulated episodes, success followed how often the decoder was confident enough to act, not how accurate it was."],
] as const;

export const methodTerms = [
  ["LOSO-CV", "Leave-one-subject-out cross-validation. One person is kept out completely while the model learns from everyone else. It is the closest test of what a new user is, yet the survey cited in my manuscript puts its use below 10% of published sEMG studies."],
  ["Target-free pipeline", "The held-out person gives the pipeline nothing: not for scaling, choosing features, fitting, choosing a model or calibrating. That is what I mean by zero calibration."],
  ["Macro-F1", "A score that gives every class the same weight. It shows when a model is only good at the common class (here, rest), which plain accuracy hides."],
  ["Domain shift", "The change in signals between people, sessions, sensors or conditions, which makes a model trained on one group harder to use on another."],
  ["Representation", "The form in which a model receives the signal. In Paper 2 I kept the MiniROCKET representation fixed and changed only the alignment method, so the effect of the method could be read on its own."],
  ["Capped-pool LOSO", "Held-out-person testing in which each fold learns from a limited, fixed set of other people, usually to save memory. The result shows what the method did under that setup, not the most it could do."],
  ["Holm correction", "A way of adjusting p-values when many comparisons are made, so that a handful of tests is not read as several separate discoveries. It is why, in Papers 4 and 5, a significant overall test does not mean that any single pairwise difference holds."],
  ["Minimum detectable effect", "The smallest real difference a study's sample could reliably confirm. Papers 4 and 5 give it next to every null result, so that 'no difference found' is not confused with 'no difference exists'."],
  ["Byte-identical rerun", "Running an analysis again, independently, and getting exactly the same output file. It shows that a result can be reproduced. It is not new data."],
  ["Provenance check", "A step that confirms where an input really came from. If that cannot be confirmed, the study stops and says so, instead of carrying on with an assumption."],
] as const;

export const education: { date: string; title: string; institution: string; description: string; coursework?: string[] }[] = [
  {
    date: "Expected September 2027",
    title: "B.Sc. Biomedical Engineering",
    institution: "Al-Andalus University for Medical Sciences, Tartus, Syria",
    description: "Undergraduate degree in progress. I expect to graduate in September 2027.",
  },
  {
    date: "2025–2026",
    title: "Erasmus+ Academic Study Mobility",
    institution: "Pázmány Péter Catholic University, Budapest, Hungary",
    description: "One semester in the 2025/26 international programme, taught in English, worth 12 ECTS. It was a term of coursework, not a degree or a research post.",
    coursework: [
      "Sensor Technologies and Biological Sensing: Excellent (5/5)",
      "Neural Interfaces and Prostheses",
      "Introduction to Artificial Intelligence",
    ],
  },
];

export const technicalCategories = [
  ["Biosignal Analysis", "sEMG · EEG · preprocessing · signal-quality assessment · feature extraction · time-window analysis · subject-level evaluation · motor-intent classification"],
  ["Machine Learning", "Python · scikit-learn · experimental design · cross-validation · domain-shift analysis · representation analysis · explainability (SHAP)"],
  ["Research Engineering", "reproducibility · provenance · experiment design · protocol documentation · research-software architecture · technical writing"],
  ["Biomedical Engineering", "biosensors · instrumentation · biomedical signal acquisition · CAD · SolidWorks · AutoCAD · FEA fundamentals"],
  ["Simulation and VR", "Unity · C# · deterministic simulation · MuJoCo · virtual-reality interaction (in progress)"],
];

export const futureDirections = [
  ["BCI & Neurotechnology", "Strict EEG motor-imagery protocols are the groundwork for noninvasive BCI research. This is a direction I am exploring, not a clinical system."],
  ["Adaptive Rehabilitation", "Decoding that is reliable and aware of the individual may support research on adaptive rehabilitation. I do not present computational results as a patient benefit."],
  ["Surgical Robotics", "Programme II, SurgIntent, asks how a human and a robot can learn together in surgical training. It starts with a virtual-reality training platform for one procedure and is still being specified. No results are claimed, and nothing here involves a physical robot, real surgical control or patient safety."],
];

/** The research lab I belong to. Facts come from the lab's own public posts and from my own statement. */
export const lab = {
  name: "Al-Andalus Neuro-Medical Innovation Lab",
  short: "ANIL",
  arabic: "مخبر الأندلس للابتكار العصبي الطبي",
  university: "Al-Andalus University for Medical Sciences",
  tagline: "Brain • Body • Data • Device • Health",
  role: "I am an official researcher at ANIL, through the university, and the head of the lab supervises my work directly.",
  about: "ANIL is a new, multidisciplinary lab at my university. It describes itself as a place where a question can become an experiment, then a graduation project or a prototype, and perhaps one day a medical-technology start-up. It says openly that it is only at the start.",
  areas: ["Neurotechnology and brain–computer interfaces", "Biosignals and wearable sensing", "Artificial intelligence and digital health", "Smart medical devices and assistive technology", "Digital design and medical prototyping"],
  fit: "The lab's questions and mine overlap. A signal becomes data, data becomes a decision, and the decision becomes an action. That is the loop my Programme I studies, from the decoder to the controller. I bring strict evaluation of biosignal decoders, experience building EMG hardware and open research software, and a virtual-reality training project in Unity. The lab gives me what I did not have before: a place to work, and a supervisor.",
} as const;

export const programmes = {
  one: {
    label: "Programme I",
    title: "Reliable Biosignal Decoding",
    subtitle: "Evaluation, Generalisation, and Control Utility",
    status: "Papers 1 to 3 submitted to journals; Papers 4 to 6 written, submission in preparation",
    description: "A research programme that I started myself, built on three plain questions: how the reliability of a biosignal decoder should be measured, how far it holds up for people and signals it has not seen, and whether a more accurate decoder really gives better control. It has six studies on sEMG, EEG and multimodal fusion, each with its own question and its own stated stage.",
    threads: [
      ["Evaluation", "Papers 1, 4 and 5", "Does a reported number mean what it seems to mean? Strict held-out-person protocols, comparison with chance, and an external cohort."],
      ["Generalisation", "Papers 2 and 3", "How much of the gap to a new person can adaptation close? I tested classical alignment and adversarial training on the same cohorts."],
      ["Control utility", "Paper 6", "Does a better decoder give better control, and can the experiment even answer that?"],
    ],
    boundary: "This is computational and offline-replay research on public datasets. It makes no clinical, online-BCI or patient-benefit claim.",
  },
  two: {
    label: "Programme II",
    title: "SurgIntent",
    subtitle: "Human–Robot Co-Learning for Intelligent Surgical Robotics",
    status: "Graduation project in specification, no results claimed",
    summary: "SurgIntent asks how a surgical task, and the way someone does it, can be written down so that it can be measured, compared and taught from. Its first part is my graduation project: a virtual-reality training platform built around one procedure, a bounded segment of robot-assisted laparoscopic cholecystectomy, with five training levels, a learned control agent and an adaptive coach. A desktop teleoperation baseline exists. The rest is still being specified, and I claim no result.",
    description: "SurgIntent asks how a surgical task, and the way someone does it, can be written down so that it can be measured, compared and taught from. What I can measure today is what an operator, or a program, actually does: where the instruments are, what they grasp, the order of events and the mistakes. The word intent in the name means the goal an action serves inside the task. It does not mean reading anyone's mind. Gaze and physiological signals (EEG, sEMG) would come in only if there is a clear question and a gain over plain performance measures.",
    relation: "It carries the habits of Programme I into a new setting, without assuming that the two programmes merge or that anything found in Programme I carries over.",
    boundary: "Nothing here involves a patient, a physical robot or real surgical control, and I make no claim about patient safety. The training strand and the robot strand are not claimed to connect until synchronised data or shared labels exist.",
    origin: [
      ["Where it came from", "Rebuilt from scratch in October 2026", "SurgIntent started as an earlier computational project built around EEG data. I set those results aside in October 2026 and rebuilt the programme from nothing, after asking what I could honestly defend. A broad field review followed (4 November 2026; 34 pages and a register of 43 sources; not a systematic review). On 4 December 2026 I wrote a master working specification for the first part, and the graduation project follows it.", "The earlier results are not shown anywhere on this site."],
    ],
    strands: [
      ["Strand one", "Training the human", "How a trainee practises in simulation, which mistakes they make, and what kind of help makes them better without making them lean on it. My graduation project is mostly this strand.", "Adaptive coaching and independent testing, measured against no coach and a fixed coach."],
      ["Strand two", "Teaching the robot", "A learning agent that picks up a skill from demonstrations (imitation learning) and then practises in simulation. In the graduation project it controls virtual instruments inside a simulator, and it is never connected to a physical robot.", "It starts from a scripted baseline, and reinforcement learning is added only if a feasibility test passes."],
      ["Strand three", "Reading the operator's state", "A bridge from EEG, sEMG or gaze to the operator's state, such as workload or attention. This is the most speculative strand. The graduation project does not depend on it, and nothing links it to the other two strands until synchronised data and shared labels exist.", "Published work exists on EEG and eye tracking for predicting performance in robot-assisted surgery. I have not tested any of it."],
    ],
    graduationProject: [
      ["Graduation project", "A training platform built around one procedure", "Medical and dental graduates, or students in their graduation stage, would train in a virtual environment on one bounded segment of robot-assisted laparoscopic cholecystectomy. A human and a learned agent work on the same task through the same tool interface, under the same safety rules and the same recording, so that their behaviour can be compared. The working title stays Surgical Training Using Virtual Reality.", "Participants are planned and not recruited. An earlier ethics approval exists. Whether it covers the redesigned task, participants and data is still being checked, and I do not assume that it does."],
      ["Why this procedure", "A clear anatomy, separable stages and a safety rule that can be tested", "Cholecystectomy has a defined anatomy (liver, gallbladder, cystic duct and artery, the common bile duct that must not be confused with them, and the hepatocystic triangle). Its stages can be separated: exposure, traction, dissection, verification, clips and division, release and removal. And it has a strong safety principle, the Critical View of Safety, which can be turned into a rule a simulation can check. The scenario starts once the field is reached and the gallbladder exposed, and ends when the gallbladder is separated and in a retrieval bag. Anaesthesia, port placement, complications and conversion to open surgery are left out. It is a segment of the operation, not a subtotal cholecystectomy.", "Any anatomical variation I add must be reviewed by a specialist. I will not generate random variants that touch critical structures."],
      ["Curriculum", "Five levels, one safety rule", "L1 anatomical navigation, L2 grasping and retraction of the gallbladder, L3 two-handed traction and countertraction, L4 controlled dissection with protected anatomy, and L5 the integrated segment. A trainee moves on by meeting stated criteria, not by completing a number of attempts. Before any simulated clip or division, the simulation requires the Critical View of Safety described in the multi-society SAGES guideline, together with a momentary pause. Each level has its own learning objective, observable events, critical errors and exit criteria.", "Mastery thresholds will come from evidence, expert review or a declared pilot, and I will fix them with a surgeon. The pause is a best practice, not a proven safeguard."],
      ["Realism", "Enough physics to teach and measure, no more", "Anatomical geometry comes first, then approximate soft-tissue deformation, then the interaction a procedure needs (grasp, retraction, countertraction, constrained dissection, clips, division, retrieval). I plan to compare three physics options on a small scene of gallbladder, liver surface and grasper: Unity's built-in physics as the baseline, a custom position-based method (XPBD) as the main candidate, and a research simulator (CRESSim with PhysX 5) as a prototype. Finite-element tissue, real force feedback, bleeding and energy-device behaviour are outside this project.", "A deformation measure is called a proxy. I will not call it real force or real tissue damage without a force measurement or a calibrated model."],
      ["Learned agent", "A control policy, not an autonomous surgeon", "The agent is a state-based tool-control policy: it learns to move virtual instruments from the simulator's own state. It starts from a scripted baseline, learns from demonstrations (behaviour cloning) and is refined by reinforcement learning (PPO) only if a feasibility test passes. A deterministic safety layer, separate from any reward, blocks forbidden actions. A procedure manager decides which phase is allowed, and the learned policy only handles movement, grip and coordination.", "It does not read images, understand anatomy visually or operate on its own, and a scripted run is never called an expert demonstration."],
      ["Adaptive coach", "Help that fades", "The coach never moves an instrument. It classifies a trainee's errors (spatial, grasping, two-handed, dissection, procedural), keeps a separate skill profile for each, chooses a hint and an amount of help, then reduces the help and tests independent performance, from full guidance down to an unaided trial. Every hint is recorded with its reason. The safety rules never fade.", "The first version uses explainable rules, not a neural network. A skill profile is a training estimate, not a measure of clinical competence."],
      ["Measuring", "Four kinds of performance, and a validity argument", "I separate technical performance (time, path, smoothness, two-handed coordination), interaction (grasp stability, slip, contact), procedure (order of phases, safety criteria, clips, division, extraction) and safety (contact with protected anatomy, premature clipping, critical errors). GOALS and GEARS are used only as structured ratings by trained observers. They are not applied to the agent, and force sensitivity is not scored where nothing measures force. A shorter path or a faster time does not automatically mean better surgery, so no motion measure becomes a skill score before its validity is argued from several kinds of evidence.", "Every run is recorded as events, motion and sampling diagnostics with provenance, and human, scripted, learned and replayed data are never mixed."],
      ["Evaluation", "Three questions, three experiments", "Does the learned agent beat the scripted baseline on a held-out subskill without safety violations? Does the coach improve unaided performance and retention against no coach and a fixed coach? How do human and agent behaviour compare on shared task, motion and safety measures, without claiming that the two are alike? Outcomes and analyses are fixed before any data are collected, the unit of analysis is stated, and splits keep operators and scenarios apart so that identity cannot leak. Sample sizes come from a pilot and a power analysis.", "Even full success would not show safe surgery on people, transfer of skill to an operating room, fewer bile-duct injuries or clinical autonomy."],
      ["Headset", "Not claimed until it is tested", "The project already contains the XR packages, but that does not mean a Meta Quest 2 is supported. Support counts only after a build runs on the headset with tracking, tool mapping, latency and frame rate checked. The Quest 2 has no eye tracking, so head or controller pose is never called gaze, and its controllers give vibration, not force feedback. If the headset test fails, the platform stays on the desktop.", "A desktop fallback is stated from the start."],
      ["Where it stands", "Built, decided, still to prove", "Built: a desktop teleoperation baseline in Unity with a Peg Transfer task, a shared tool-command contract, event and motion recording, and a Python analysis kit whose 117 tests pass. Decided: the procedure, the five levels, the learned agent and the coach. Still to prove: the anatomy and tissue interaction, the agent and the coach themselves, headset operation, and everything that involves participants.", "Passing Python tests does not show that the Unity code compiles or runs, or that a headset works. Those are tested separately."],
      ["Work plan", "Eight work packages and four early tests", "WP0 fixes the clinical and research specification with a surgeon. WP1 to WP3 rebuild the architecture, add anatomy and physics, and turn the five levels into tasks. WP4 and WP5 build the agent and the coach, WP6 validates and runs the experiments, and WP7 packages a release that others can rerun. Four small feasibility tests (clinical, physics, agent, coach) come before the specification is frozen.", "Progress is tied to passing these gates. No completion date is promised."],
      ["Data and ethics", "What I will protect", "Participants would give informed consent that says what is recorded, why, for how long, and how to withdraw. Records use pseudonymous codes, with the identity key stored separately and access restricted, and no names, faces or voices go into the data files. Storage and transfer are encrypted. EEG, EMG or eye tracking, if ever added, would be treated as extra sensitive research data with its own consent. Any step towards decision support, a medical device or a link to a real surgical system would change the intended purpose and the evidence needed.", "The scope change of 4 December needs review by my supervisors and the ethics committee before any participant data are collected."],
    ],
    foundationsNote: "These come from the reference register of my working specification (50 entries). I list some of them so that a reader can see what the plan stands on. Being in my register does not mean that I have verified every claim in each source.",
    foundations: [
      ["Safe cholecystectomy: multi-society SAGES guideline", "Brunt et al., Annals of Surgery, 2020", "Defines the Critical View of Safety and the pause before clipping that my safety layer follows.", "https://doi.org/10.1097/SLA.0000000000003791"],
      ["A VR training curriculum for laparoscopic cholecystectomy", "Aggarwal et al., British Journal of Surgery, 2009", "An early curriculum for this very procedure, built and tested across experience groups.", "https://doi.org/10.1002/bjs.6679"],
      ["A structured VR curriculum and porcine cholecystectomy", "Prospective comparative study, 2026 (PMID 42257933)", "71 trainees; median GOALS 17.6 against 14.0 (p = 0.013). Encouraging for structured VR curricula, but not a validation of my system.", "https://pubmed.ncbi.nlm.nih.gov/42257933/"],
      ["Proving the effectiveness of the Fundamentals of Robotic Surgery curriculum", "Multi-institutional randomised trial, 2020 (PMID 32675553)", "Evidence for proficiency-based robotic skills training, which shapes how I define mastery.", "https://pubmed.ncbi.nlm.nih.gov/32675553/"],
      ["GEARS and GOALS", "Goh et al., 2012 (DOI 10.1016/j.juro.2011.09.032); Vassiliou et al., 2005 (DOI 10.1016/j.amjsurg.2005.04.004)", "Structured rating scales for robotic and laparoscopic skill. I borrow them for human raters only.", "https://doi.org/10.1016/j.juro.2011.09.032"],
      ["ImitateCholec", "Hansen et al., Scientific Data, 2026", "More than 18,000 demonstrations from 34 ex vivo porcine cholecystectomies, with video and kinematics: the closest dataset for imitation learning in this procedure. It is not ready-made Unity data.", "https://doi.org/10.1038/s41597-025-06526-z"],
      ["SRT-H: hierarchical, language-conditioned imitation learning for autonomous surgery", "Science Robotics, 2025", "Shows what others have achieved on ex vivo tissue, which is exactly what I do not claim.", "https://doi.org/10.1126/scirobotics.adt5254"],
      ["XPBD: position-based simulation of compliant constrained dynamics", "Macklin, Müller and Chentanez, 2016", "The candidate method for approximate tissue deformation.", "https://doi.org/10.1145/2994258.2994272"],
      ["The IDEAL framework for surgical robotics", "Nature Medicine, 2024", "A staged way to evaluate surgical robotics, which sets my expectations for what to prove before what.", "https://doi.org/10.1038/s41591-023-02732-7"],
      ["EEG and eye tracking for predicting performance and learning in robot-assisted surgery", "npj Science of Learning, 2024", "The evidence behind the third strand. I have not tested it myself.", "https://doi.org/10.1038/s41539-024-00216-y"],
    ] as const,
    translation: [
      ["Beyond the thesis", "What would have to be true first", "If the platform works, the people who might use it are medical schools, simulation centres and training programmes. I treat that only as a hypothesis. It needs conversations with those users, a prototype they can criticise, and evidence that training on the platform helps. Nothing about a market has been tested. The platform is a research and teaching tool. Using it for clinical decision support, as a medical device, or connected to a real surgical system would change its intended purpose and the evidence and approvals it needs. The FDA's draft guidance on robotically-assisted surgical devices (September 2026) is non-binding, and the EU AI Act's obligations depend on the intended purpose and phase in between December 2027 and August 2028. I will recheck both before any release.", "Nothing on this site is a product claim."],
    ],
  },
} as const;

export const humanMotorIntelligence = {
  status: "RELEASED" as ClaimStatus,
  title: "Human Motor Intelligence",
  description: "Human Motor Intelligence is how I keep Programme I organised. It is a registry: a record of the six studies, where each one's code and data are archived, what each publication status rests on, and what each result does not show. It holds no code of its own, because every study keeps its own repository. Four research platforms (BioSignal-FM, MyoAdapt, MyoControl and MyoSim) sit alongside it for measurement, adaptation, reproducibility and simulation.",
  programmeStatus: "Registry v2.0.0 (4 December 2026) lists the six studies in three tracks: sEMG decoding (Papers 1 to 3), EEG and multimodal decoding (Papers 4 and 5) and decoder-to-control (Paper 6).",
  publicReleaseStatus: "Registry v2.0.0. The earlier repository (v1.2.0, Zenodo 23406267) is kept as a historical record.",
  publicReleaseScope: "The registry lists the six papers with every persistent identifier, including superseded and historical ones. It also holds the programme charter, a short synthesis across the studies, the limits of each result, and a publication-status file that records a status only when a paper's own repository states it. Scripts check the registry, its links and its checksums.",
  boundary: "Everything here is non-clinical: simulation and offline replay. Nothing in the registry shows real-time control, benefit to a user, hardware performance or a clinical outcome.",
  links: [
    { label: "Programme registry (GitHub)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme", kind: "repository" as const },
    { label: "Programme archive (Zenodo)", href: "https://doi.org/10.5281/zenodo.24850757", kind: "archive" as const },
    { label: "Earlier repository (historical)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence", kind: "repository" as const },
    { label: "Earlier archive v1.2.0 (Zenodo, historical)", href: "https://doi.org/10.5281/zenodo.23406267", kind: "archive" as const },
  ],
};

export const engineeringProjects = [
  {
    title: "Muscle-Tension Measurement Device",
    type: "University Applied Engineering Project",
    status: "Completed · delivered to the university · graded 91% (Excellent)",
    description: "A non-invasive surface-EMG device that measures muscle tension, which I co-designed and built for a university course: Ag/AgCl electrodes, an AD620 instrumentation amplifier, a 450 Hz Sallen–Key low-pass filter, a 50 Hz notch filter, envelope extraction, Arduino Uno acquisition at 1 kHz, and a Python interface that computes RMS, MAV and peak amplitude. It was delivered to the university as a course project and graded 91% (Excellent).",
    boundary: "A finished applied coursework project. I have not validated it against a reference instrument, and it is not a clinical or diagnostic device.",
  },
] as const;
