/**
 * Human Motor Intelligence (HMI) programme data for the site.
 * Mirrors the programme registry (Qussai-BME/Human-Motor-Intelligence-Programme, v2.0.0, 4 December 2026):
 * the six studies, their repositories, persistent identifiers, source data and evidence boundaries.
 * Statuses are NOT stored here. They come from researchProjects in portfolio.ts so there is one source of truth.
 */
export type ResourceState = "current" | "historical" | "superseded" | "upstream";

export type Resource = {
  label: string;
  href: string;
  doi?: string;
  version?: string;
  state: ResourceState;
};

export type TrackId = "semg" | "eeg" | "control";

export type Study = {
  id: "P1" | "P2" | "P3" | "P4" | "P5" | "P6";
  slug: string;
  track: TrackId;
  short: string;
  mapLabel: string;
  data: string;
  participants: string;
  protocol: string;
  headline: string[];
  repository: string;
  resources: Resource[];
  reproducesFrom: string;
  notSupported: string[];
};

export const HMI_REPO = "https://github.com/Qussai-BME/Human-Motor-Intelligence-Programme";

export const tracks: { id: TrackId; no: string; title: string; short: string; focus: string; studies: Study["id"][] }[] = [
  { id: "semg", no: "01", title: "sEMG motor decoding", short: "sEMG", focus: "Does the number mean what it seems to mean? Then, what do classical alignment and adversarial training add? All tested on people the model has not seen.", studies: ["P1", "P2", "P3"] },
  { id: "eeg", no: "02", title: "EEG and multimodal decoding", short: "EEG + fusion", focus: "The same strict test on EEG from a public cohort, and then a comparison of EEG, EMG and their fusion, each measured against chance.", studies: ["P4", "P5"] },
  { id: "control", no: "03", title: "Reliable intent-to-action systems", short: "Control", focus: "What a decoder's confidence, a controller's gate and the definition of success do to the outcome of a simulated task.", studies: ["P6"] },
];

export const studies: Study[] = [
  {
    id: "P1",
    slug: "metric-integrity",
    track: "semg",
    short: "Metric integrity: when rest inflates the score",
    mapLabel: "Metric integrity",
    data: "NinaPro DB2, DB3, DB7",
    participants: "73 participants",
    protocol: "Strict zero-calibration LOSO",
    headline: ["XGBoost accuracy was 65.96% on DB7, 54.64% on DB2 and 43.46% on DB3", "The macro-F1 of the same models was only 27.14%, 21.89% and 4.01%", "On DB3, rest recall was 97.5% and accuracy on active gestures only 3.6%"],
    repository: "https://github.com/Qussai-BME/sEMG-Zero-Calibration-LOSO-Benchmark",
    resources: [{ label: "Research archive: code and results", href: "https://doi.org/10.5281/zenodo.21940345", doi: "10.5281/zenodo.21940345", state: "current" }],
    reproducesFrom: "You can rerun the released code and check the results and validation files. The NinaPro recordings themselves stay under their own access terms.",
    notSupported: ["Clinical validity", "That hand-crafted features beat deep learning in general", "Anything beyond the three cohorts tested"],
  },
  {
    id: "P2",
    slug: "minirocket-domain-shift",
    track: "semg",
    short: "Classical alignment on a MiniROCKET representation",
    mapLabel: "MiniROCKET UDA",
    data: "NinaPro DB2, DB3, DB7",
    participants: "73 held-out participants",
    protocol: "Capped-pool held-out-person adaptation with unlabelled calibration data from the target person (not full LOSO, not zero calibration)",
    headline: ["Mean accuracy from raw to CORAL: DB7 20.7 to 22.0, DB3 8.9 to 8.4, DB2 11.5 to 12.5", "CORAL cut the covariance distance by 81 to 90% in 365 fold–seed evaluations", "TCA gave no significant gain, and Subspace Alignment lowered accuracy"],
    repository: "https://github.com/Qussai-BME/MiniROCKET-sEMG-CrossSubject-DomainAdaptation",
    resources: [
      { label: "Software and results archive", href: "https://doi.org/10.5281/zenodo.23136515", doi: "10.5281/zenodo.23136515", version: "v2.0.0", state: "current" },
      { label: "Software archive v1.0.0 (superseded: do not use its results)", href: "https://doi.org/10.5281/zenodo.21940501", doi: "10.5281/zenodo.21940501", version: "v1.0.0", state: "superseded" },
    ],
    reproducesFrom: "The archived v2.0.0 code and results, plus the original NinaPro data. The split between calibration and test repetitions is a way of evaluating offline, not a protocol for real use.",
    notSupported: ["Strict zero calibration", "Full source-pool LOSO", "That domain adaptation always helps", "Any use of the v1.0.0 results"],
  },
  {
    id: "P3",
    slug: "lite-dan",
    track: "semg",
    short: "Lite-DAN and adversarial training",
    mapLabel: "Lite-DAN",
    data: "NinaPro DB2, DB3, DB7",
    participants: "73 participants",
    protocol: "Strict zero-calibration LOSO; 27 experiments and 657 model fits",
    headline: ["Lite-DAN without its adversarial part matched or beat the full adversarial model on every cohort", "Source-only CORAL on XGBoost lowered accuracy on DB7 by 8.16 points", "The same people were hard for every approach (correlation 0.65 to 0.80)"],
    repository: "https://github.com/Qussai-BME/LiteDAN-cross-subject-sEMG",
    resources: [{ label: "Protocol, code and results archive", href: "https://doi.org/10.5281/zenodo.22768799", doi: "10.5281/zenodo.22768799", version: "protocol v1.1", state: "current" }],
    reproducesFrom: "The source code, the configuration and the per-fold results are released. The raw data and the very large feature caches are not, so they have to be regenerated.",
    notSupported: ["That adversarial adaptation never works", "That all domain adaptation is ineffective", "Clinical or prosthetic-device validity"],
  },
  {
    id: "P4",
    slug: "eeg-evaluation",
    track: "eeg",
    short: "Five fixed EEG decoders on OpenBMI",
    mapLabel: "OpenBMI EEG",
    data: "OpenBMI (NEMAR derivative nm000338)",
    participants: "54 participants, 54,000 retained predictions",
    protocol: "Strict zero-calibration LOSO over 54 folds; five fixed decoders",
    headline: ["Mean macro-F1 was 0.597 to 0.636, and no pairwise difference survived Holm correction (smallest p = 0.1095)", "83.5% of the macro-F1 variance lay between participants and 1.3% between models", "On the secondary outcome, the small CNN–TCN led on balanced accuracy after correction"],
    repository: "https://github.com/Qussai-BME/P4-OpenBMI-Research",
    resources: [
      { label: "Software and reproduction tools", href: "https://doi.org/10.5281/zenodo.24834663", doi: "10.5281/zenodo.24834663", version: "v1.0.2", state: "current" },
      { label: "Derived predictions and statistics", href: "https://doi.org/10.5281/zenodo.24835790", doi: "10.5281/zenodo.24835790", version: "v1.0.2", state: "current" },
      { label: "Source data: OpenBMI NEMAR derivative", href: "https://doi.org/10.82901/nemar.nm000338", doi: "10.82901/nemar.nm000338", version: "v1.0.5", state: "upstream" },
    ],
    reproducesFrom: "The 54,000 saved trial-level predictions: you can re-derive the participant metrics and the statistics. Preprocessing of the raw recordings, feature extraction and model fitting are not rerun.",
    notSupported: ["Reproduction from raw EEG to predictions", "A confirmed macro-F1 ranking of the models after Holm correction", "A diagnosis of BCI illiteracy", "Clinical readiness"],
  },
  {
    id: "P5",
    slug: "transparent-eeg-emg-fusion",
    track: "eeg",
    short: "EEG, EMG and fusion on Jeong2020",
    mapLabel: "EEG–EMG fusion",
    data: "Jeong2020 (NEMAR derivative nm000311)",
    participants: "24 analysed participants, 13,200 trial records",
    protocol: "Strict 24-fold LOSO; four fixed LDA pipelines",
    headline: ["Mean macro-F1 was 0.048 to 0.081, below the 0.0905 dummy reference for all four pipelines", "Neither early nor late fusion beat EEG-only after Holm correction", "The EEG pipelines reached 11.3 to 11.4% accuracy against 9.09% for chance"],
    repository: "https://github.com/Qussai-BME/P5-Jeong2020-EEG-EMG-Research",
    resources: [
      { label: "Software and reproduction tools", href: "https://doi.org/10.5281/zenodo.24834683", doi: "10.5281/zenodo.24834683", version: "v1.0.1", state: "current" },
      { label: "Derived feature caches, predictions and statistics", href: "https://doi.org/10.5281/zenodo.24835533", doi: "10.5281/zenodo.24835533", version: "v1.0.1", state: "current" },
      { label: "Source data: Jeong2020 NEMAR derivative", href: "https://doi.org/10.82901/nemar.nm000311", doi: "10.82901/nemar.nm000311", version: "v1.0.2", state: "upstream" },
    ],
    reproducesFrom: "The 24 derived feature caches: you can rerun the path from cache to model, predictions and statistics. The raw recordings and the step from raw to features are not reproduced.",
    notSupported: ["That fusion does not work in general", "That EMG carries no information", "Reproduction from raw recordings to features", "Any clinical or online BCI claim"],
  },
  {
    id: "P6",
    slug: "control-utility",
    track: "control",
    short: "Decoder confidence and simulated control",
    mapLabel: "Gated control",
    data: "PhysioNet EEGMMIDB",
    participants: "105 of 109 participants retained; 72,350 simulated episodes",
    protocol: "Offline replay of EEG decoder outputs (sample-and-hold) and an emulator, in a deterministic simulator",
    headline: ["The best cross-subject decoder reached only 0.597 balanced accuracy", "D4 raw completed 66.48% of tasks but made false grasps in 43.94% of episodes, with 22.54% cue-correct success", "Success followed how often the confidence gate opened, not how accurate the decoder was"],
    repository: "https://github.com/Qussai-BME/P6-EEGMMIDB-Research",
    resources: [
      { label: "Software archive cited in the paper", href: "https://doi.org/10.5281/zenodo.24833226", doi: "10.5281/zenodo.24833226", version: "v1.0.1", state: "current" },
      { label: "Software, all versions (concept record)", href: "https://doi.org/10.5281/zenodo.24759804", doi: "10.5281/zenodo.24759804", version: "all versions", state: "current" },
      { label: "Derived data and provenance", href: "https://doi.org/10.5281/zenodo.24761201", doi: "10.5281/zenodo.24761201", state: "current" },
      { label: "Software v1.0.0 (version-specific record)", href: "https://doi.org/10.5281/zenodo.24759805", doi: "10.5281/zenodo.24759805", version: "v1.0.0", state: "historical" },
      { label: "Source data: PhysioNet EEGMMIDB", href: "https://doi.org/10.13026/C28G6P", doi: "10.13026/C28G6P", version: "v1.0.0", state: "upstream" },
    ],
    reproducesFrom: "The released software and the archive of derived data and provenance. Nobody has rerun the whole thing from the raw recordings, and the sensitivity arm is exploratory.",
    notSupported: ["Real-time or online EEG control", "Control of a physical or surgical robot", "Clinical efficacy", "A direct comparison of the within-subject reference with the cross-subject decoders"],
  },
];

export const programmeArchive: Resource[] = [
  { label: "Programme registry v2.0.0 (GitHub)", href: HMI_REPO, version: "v2.0.0", state: "current" },
  { label: "Programme archive (Zenodo)", href: "https://doi.org/10.5281/zenodo.24850757", doi: "10.5281/zenodo.24850757", state: "current" },
  { label: "Predecessor repository (GitHub)", href: "https://github.com/Qussai-BME/Human-Motor-Intelligence", state: "historical" },
  { label: "Predecessor archive v1.2.0 (Zenodo)", href: "https://doi.org/10.5281/zenodo.23406267", doi: "10.5281/zenodo.23406267", version: "v1.2.0", state: "historical" },
];

/** Figures shown in the at-a-glance strip. Participant records, not a count of unique people: NinaPro 73 + OpenBMI 54 + Jeong2020 24 + EEGMMIDB 105. Papers 1 to 3 all use the same 73 NinaPro participants. */
export const programmeStats: { value: string; label: string; note: string }[] = [
  { value: "6", label: "studies", note: "in three tracks" },
  { value: "4", label: "public datasets", note: "NinaPro, OpenBMI, Jeong2020 and EEGMMIDB" },
  { value: "256", label: "participant records", note: "73 + 54 + 24 + 105 across four public datasets; Papers 1 to 3 share the 73" },
  { value: "9", label: "current archive records", note: "Zenodo records marked current in the programme registry; two derived-data records were still drafts on 4 December" },
  { value: "72,350", label: "simulated episodes", note: "Paper 6: offline replay and emulator" },
];

export const synthesis = {
  thread: "The six studies keep returning to one gap: how well a model seems to do, and how reliable it is once the person, the signal, the representation or the task changes. They are not one neat benchmark, and I do not present them as one.",
  supports: [
    "A score has to be read together with class balance, the people tested, the protocol and the definition of success.",
    "Generalising to a new person is not one thing. The representation, the adaptation method, the signal and the people held out all change the answer.",
    "Adding a signal or a more complex model did not automatically improve what I tested.",
    "A decoder's classification performance alone does not tell you whether it will control something well.",
  ],
  doesNotSupport: [
    "That all six studies use strict zero calibration.",
    "That sEMG, EEG and EEG–EMG results can be compared with each other directly.",
    "That a negative result on one dataset rules out a whole family of methods.",
    "That the simulated results of Paper 6 show real-time, physical-robot, surgical, patient-facing or clinical ability.",
    "That the six studies together prove a deployable motor-intent system.",
  ],
};

export const protocolVocabulary: [string, string][] = [
  ["Strict zero calibration", "I use these words only for Papers 1, 3 and 4. The held-out person contributes nothing to fitting, scaling, selection or calibration."],
  ["Capped-pool held-out-person adaptation", "Paper 2. Each fold trains on a capped pool of other people and uses unlabelled calibration repetitions from the held-out person."],
  ["Re-analysis from saved predictions", "Paper 4. The statistics are re-derived from the saved trial-level predictions, not from the raw recordings."],
  ["Cache-to-statistics reproduction", "Paper 5. The modelling stage is rerun from checksummed feature caches."],
  ["Offline sample-and-hold replay", "Paper 6. Predictions made epoch by epoch are replayed into a simulator. This is not online, real-time or physical-robot control."],
];

export const verificationPath: [string, string, string][] = [
  ["01", "Read the registry", "The programme repository holds the main record of the six studies, every persistent identifier (current, historical and superseded) and the publication-status file. It needs no extra software, and its scripts check the registry, its links and its checksums."],
  ["02", "Re-derive the statistics", "Paper 4 re-derives its participant-level statistics with one command from 54,000 saved predictions. Paper 5 reruns scaling and LDA from 24 derived feature caches. Paper 6 ships its software with an archive of derived data and provenance. Papers 1 to 3 ship their code with per-fold results."],
  ["03", "Know what is not reproduced", "Raw recordings are not redistributed. Papers 4 to 6 do not rerun the preprocessing of raw recordings, and Papers 1 to 3 need the original NinaPro data to rebuild the features. The limits are written down for each study."],
];

export const trackOf = (slug: string): TrackId | undefined => studies.find((s) => s.slug === slug)?.track;
export const studyOf = (slug: string): Study | undefined => studies.find((s) => s.slug === slug);
