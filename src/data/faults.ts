export interface RoFaultSymptom {
  id: string;
  label: string;
  problemTitle: string;
  likelyCause: string;
  estimateRange: string;
  repairTime: string;
  recommendedAction: string;
  showInEstimator: boolean;
  showOnHomePreview: boolean;
}

export const RO_FAULT_MATRIX: RoFaultSymptom[] = [
  {
    id: "water-leaking",
    label: "Water Leaking",
    problemTitle: "Water Leaking Under Unit or External Bowl",
    likelyCause:
      "Split 1/4\" push-fit elbow, hardened pre-filter housing O-ring, or stuck 24V solenoid valve overflowing the float chamber.",
    estimateRange: "₹299 – ₹648",
    repairTime: "35–50 min",
    recommendedAction: "Shut inlet valve & run leakage pressure test",
    showInEstimator: true,
    showOnHomePreview: true,
  },
  {
    id: "bad-taste-high-tds",
    label: "Bad Taste / High TDS",
    problemTitle: "Metallic Taste, Odor, or High Output TDS",
    likelyCause:
      "Saturated coconut-shell carbon media, depleted 80 GPD membrane, or drifted MTDS blending valve during tanker water mix.",
    estimateRange: "₹549 – ₹3,499",
    repairTime: "45–60 min",
    recommendedAction: "Digital TDS calibration & filter stage swap",
    showInEstimator: true,
    showOnHomePreview: true,
  },
  {
    id: "slow-tank-filling",
    label: "Slow Tank Filling",
    problemTitle: "Slow Storage Tank Fill or Weak Flow",
    likelyCause:
      "Overhead tank rust or monsoon silt choking the 5-micron spun pre-filter, scaled RO membrane, or weak 100 GPD booster pump.",
    estimateRange: "₹399 – ₹1,599",
    repairTime: "40–60 min",
    recommendedAction: "Pre-filter flush & pump PSI check",
    showInEstimator: true,
    showOnHomePreview: true,
  },
  {
    id: "no-power-uv-beeping",
    label: "No Power / UV Beeping",
    problemTitle: "No Power, Dead LED, or Continuous UV Beep",
    likelyCause:
      "Surge-damaged 24V/2.5A SMPS power adapter from building voltage spikes, tripped UV ballast choke, or faulty float micro-switch.",
    estimateRange: "₹299 – ₹1,548",
    repairTime: "30–45 min",
    recommendedAction: "14-point electrical & SMPS adapter test",
    showInEstimator: true,
    showOnHomePreview: true,
  },
  {
    id: "annual-filter-change",
    label: "Annual Filter Change",
    problemTitle: "Overdue Annual Filter & Membrane Overhaul",
    likelyCause:
      "Completed 8–12 months of Mumbai municipal or blended tanker filtration; inline sediment, carbon, and membrane media are exhausted.",
    estimateRange: "₹3,499 (₹4,999/yr AMC)",
    repairTime: "60 min",
    recommendedAction: "QR-sealed sediment, carbon & membrane overhaul",
    showInEstimator: true,
    showOnHomePreview: true,
  },
  {
    id: "installation-shifting",
    label: "Installation / Shifting",
    problemTitle: "Flat Relocation, Wall-Mount Install & Plumbing",
    likelyCause:
      "Shifting flats across Mumbai or commissioning a boxed purifier needing tile-safe brackets, diverter valve, and reject line routing.",
    estimateRange: "₹499",
    repairTime: "60–90 min",
    recommendedAction: "Book standard uninstallation or mounting slot",
    showInEstimator: true,
    showOnHomePreview: true,
  },
  {
    id: "continuous-drain-flow",
    label: "Continuous Drain Water",
    problemTitle: "Wastewater Pipe Running Even When Tank Is Full",
    likelyCause:
      "Worn FR-450 flow restrictor, jammed high-pressure shutoff switch, or solenoid valve diaphragm failing to close at cut-off.",
    estimateRange: "₹299 – ₹648",
    repairTime: "30–45 min",
    recommendedAction: "Solenoid & auto-shutoff valve inspection",
    showInEstimator: false,
    showOnHomePreview: false,
  },
  {
    id: "pump-vibration-noise",
    label: "Loud Pump Vibration",
    problemTitle: "Heavy Booster Pump Vibration or Dry Buzzing",
    likelyCause:
      "Pump diaphragm running dry from choked pre-filter starvation, airlock in inlet line, or perished rubber mounting grommets.",
    estimateRange: "₹399 – ₹1,599",
    repairTime: "45–60 min",
    recommendedAction: "Inlet starvation flush & pump head check",
    showInEstimator: false,
    showOnHomePreview: false,
  },
];

export const ESTIMATOR_FAULTS = RO_FAULT_MATRIX.filter(
  (item) => item.showInEstimator
);

export const HOME_SYMPTOM_PREVIEW = RO_FAULT_MATRIX.filter(
  (item) => item.showOnHomePreview
);
