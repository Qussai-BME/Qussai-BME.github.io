/**
 * Image register for the site. Every picture is the author's own work and was supplied by him on 8 December 2026.
 * Each entry says what the picture shows and, as plainly, what it does not show.
 * docs/ASSET_REGISTER.md carries the same list with source and rights notes.
 */
export type SiteImage = { id: string; src: string; width: number; height: number; alt: string; caption: string; notShown: string };

export const images: Record<string, SiteImage> = {
  "biosignal-fm": { id: "biosignal-fm", src: "/images/biosignal-fm-pretrain-demo.webp", width: 1400, height: 604, alt: "Screenshot of the BioSignal-FM demonstration app on its Pretrain page, with a training-loss chart after a short run.", caption: "BioSignal-FM, Pretrain page of the demonstration app after a short 15-step run.", notShown: "It shows that the interface and the training loop run. It says nothing about how well the learned representation transfers between people." },
  "myocontrol-signal": { id: "myocontrol-signal", src: "/images/myocontrol-signal-analysis.webp", width: 1400, height: 674, alt: "Screenshot of MyoControl's signal-analysis view: raw and filtered EMG traces with an RMS envelope and quality indicators.", caption: "MyoControl, signal-analysis view: a raw channel, the filtered channel and the RMS envelope.", notShown: "The numbers on screen belong to the demonstration session. They are not a result of any study on this site." },
  "myocontrol-stats": { id: "myocontrol-stats", src: "/images/myocontrol-statistics.webp", width: 1400, height: 617, alt: "Screenshot of MyoControl's statistics tab with a table of descriptive statistics and a feature correlation matrix.", caption: "MyoControl, statistics tab: descriptive statistics and a feature correlation matrix.", notShown: "A view of the tool, not an analysis of a study." },
  "myocontrol-class": { id: "myocontrol-class", src: "/images/myocontrol-classification.webp", width: 1305, height: 846, alt: "Screenshot of MyoControl's classification tab with accuracy figures and a SHAP feature-importance chart.", caption: "MyoControl, classification tab, with a SHAP feature-importance chart.", notShown: "The accuracy figures are those of the demonstration session shown. They are not results of Papers 1 to 6." },
  "myoadapt": { id: "myoadapt", src: "/images/myoadapt-home.webp", width: 1400, height: 374, alt: "Top of the MyoAdapt home screen, showing the platform name, version 2.0.0 and its module, dataset, model and test counts.", caption: "MyoAdapt, home screen, version 2.0.0: the counts are the ones the app itself reports.", notShown: "A screenshot of the landing page. It does not show an experiment or a result." },
  "myosim-twin": { id: "myosim-twin", src: "/images/myosim-hardware-twin.webp", width: 1400, height: 755, alt: "Screenshot of MyoSim's Hardware Twin page with sliders for command delay and fault timing, and the outcome of one run.", caption: "MyoSim, Hardware Twin page: command delay and a deterministic fault set by sliders, and the outcome of one run.", notShown: "The page itself says the profiles are engineering assumptions, not measured parameters, and that one successful run is not a reliability claim." },
  "myosim-run": { id: "myosim-run", src: "/images/myosim-run-result.webp", width: 1365, height: 767, alt: "MyoSim result of one simulated pick-and-place run, with a clean render and a debug overlay of a robot hand reaching an object.", caption: "MyoSim, one simulated pick-and-place run: a clean render and a debug overlay.", notShown: "A single simulated run. It shows no benchmark, no physical hardware and no safety result." },
  "semg-block": { id: "semg-block", src: "/images/semg-device-block-diagram.svg", width: 1000, height: 560, alt: "Block diagram of a surface-EMG device in ten numbered blocks: electrode inputs, instrumentation amplifier, 20 Hz high-pass, 450 Hz low-pass, 50 Hz notch, precision rectifier, 3 Hz envelope filter, ADC input, digital filter and a controller unit.", caption: "Block diagram of the muscle-tension (sEMG) device from my university course, redrawn in English from my original Arabic drawing with the values unchanged.", notShown: "A design drawing. It is not a measurement, and it does not show how accurate the device is." },
  "semg-circuit": { id: "semg-circuit", src: "/images/semg-device-schematic.webp", width: 1688, height: 830, alt: "Circuit schematic of the analogue chain of the sEMG device, around an AD620 instrumentation amplifier, with filter stages and an ADC input.", caption: "Circuit schematic of the same analogue chain, built around an AD620 instrumentation amplifier. The Arabic title and labels of my original were replaced with English ones; the circuit is untouched.", notShown: "I have not checked the device against a reference instrument, so no accuracy is claimed." },
};

/** What each platform does, in a sentence, and what it does not claim. Version, role and links come from portfolio.ts. */
export const systemNotes: Record<string, { does: string; notClaimed: string; imageIds: string[]; extra?: string }> = {
  "biosignal-fm": {
    does: "An open framework for learning representations of surface biosignals. The demonstration app has Overview, Pretrain, Finetune, Evaluate and Deploy pages.",
    notClaimed: "That a representation learned this way transfers between people better than hand-crafted features. That idea is proposed in the framework and not tested.",
    imageIds: ["biosignal-fm"],
  },
  "myocontrol": {
    does: "An app for looking closely at EMG: signal analysis, feature extraction, spectral analysis, classification with SHAP explanations, statistics, a technical report and a session history.",
    notClaimed: "Clinical use, or that anything it shows is a validated measurement of a patient.",
    imageIds: ["myocontrol-signal", "myocontrol-class", "myocontrol-stats"],
  },
  "myoadapt": {
    does: "A research platform for cross-subject sEMG experiments on a normal CPU. Its own home screen lists classification, regression, zero-shot cross-user evaluation and domain adaptation.",
    notClaimed: "That it is a medical device, or that the adaptation methods it contains work well for every person.",
    imageIds: ["myoadapt"],
  },
  "myosim": {
    does: "A non-clinical simulator. A decoder's output goes to a decision engine, a controller and a safety layer, then to a MuJoCo robot model and a task, and every run can be replayed and checked from a recorded path with hashes.",
    notClaimed: "That it trains or preprocesses EMG or EEG, that its optional hardware-twin actuator is calibrated to a real device, or that one successful run says anything about reliability.",
    imageIds: ["myosim-run", "myosim-twin"],
    extra: "One documented run (release R2.3): a DB7 recording of subject 21, about 560 windows, replayed through MyoSim twice, once with the ground-truth labels and once with a real decoder. Both finished in 100.6 s. The final error was 0.0485 m with ground truth and 0.0548 m with the real decoder. Ground truth needed 171 grasp-stability steps and 7 corrections, the real decoder 11 and 51. That is one simulated loop. It is not a benchmark of decoders, it says nothing about hardware, and it is separate from the Paper 6 experiments.",
  },
};
