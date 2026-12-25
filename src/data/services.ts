export type ServiceCategory =
  | "Diagnostics"
  | "Filtration"
  | "Installation"
  | "Commercial"
  | "AMC";

export interface BookableService {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  priceInr: number;
  priceDisplay: string;
  durationMinutes: number;
  durationDisplay: string;
  defaultOrder: number;
  recencyOrder: number;
  warranty: string;
  shortDescription: string;
  inclusions: string[];
}

export interface RateCardRow {
  serviceOrPart: string;
  priceDisplay: string;
  estimatedTime: string;
  warranty: string;
  notes: string;
}

export const BOOKABLE_SERVICES: BookableService[] = [
  {
    id: "svc-commercial-ro",
    slug: "commercial-25-50-lph-ro-servicing",
    title: "Commercial 25-50 LPH RO System Servicing",
    category: "Commercial",
    priceInr: 299,
    priceDisplay: "₹299",
    durationMinutes: 90,
    durationDisplay: "90 min",
    defaultOrder: 1,
    recencyOrder: 2,
    warranty: "30-day service warranty",
    shortDescription:
      "Preventive checkup, pressure gauge calibration, and membrane flush for clinics, cafes, and offices across Mumbai.",
    inclusions: [
      "Input/output digital TDS & flow-rate benchmarking",
      "High-pressure pump amperage & switch inspection",
      "20-inch jumbo pre-filter housing cleaning & pressure check",
    ],
  },
  {
    id: "svc-prefilter-flush",
    slug: "pre-filter-housing-flush-deep-clean",
    title: "Pre-Filter Housing Flush & Deep Clean",
    category: "Filtration",
    priceInr: 399,
    priceDisplay: "₹399",
    durationMinutes: 35,
    durationDisplay: "35 min",
    defaultOrder: 2,
    recencyOrder: 4,
    warranty: "30-day leak-free warranty",
    shortDescription:
      "Removes red rust, overhead tank silt, and monsoon turbidity trapped in external pre-filter bowls before it chokes your membrane.",
    inclusions: [
      "External bowl descaling & food-grade O-ring lubrication",
      "Spun sediment rinse or quick replacement inspection",
      "Raw inlet pressure & TDS verification test",
    ],
  },
  {
    id: "svc-installation",
    slug: "ro-purifier-uninstallation-or-installation",
    title: "RO Purifier Uninstallation or Installation",
    category: "Installation",
    priceInr: 499,
    priceDisplay: "₹499",
    durationMinutes: 90,
    durationDisplay: "90 min",
    defaultOrder: 3,
    recencyOrder: 3,
    warranty: "30-day mounting & plumbing warranty",
    shortDescription:
      "Safe wall-mounting, inlet diverter valve fitting, reject line routing, and storage tank flushing for flat shifts in Mumbai.",
    inclusions: [
      "Tile-safe masonry drilling & vibration-damped wall brackets",
      "Push-fit 1/4\" food-grade inlet and drain line routing",
      "Tank sanitization & calibrated TDS test after first fill",
    ],
  },
  {
    id: "svc-diagnostics",
    slug: "standard-ro-inspection-leakage-diagnostics",
    title: "Standard RO Inspection & Leakage Diagnostics",
    category: "Diagnostics",
    priceInr: 299,
    priceDisplay: "₹299",
    durationMinutes: 45,
    durationDisplay: "45 min",
    defaultOrder: 4,
    recencyOrder: 1,
    warranty: "Inspection fee adjusted on same-visit repair",
    shortDescription:
      "Complete 14-point electrical, booster pump, solenoid valve, and internal tubing diagnosis for leaks, no-water, or UV alarm beeps.",
    inclusions: [
      "Calibrated handheld digital TDS input vs. purified check",
      "Booster pump PSI pressure & SMPS voltage testing",
      "Exact itemized repair quote before any part is opened",
    ],
  },
  {
    id: "svc-complete-filter-change",
    slug: "complete-ro-sediment-carbon-membrane-change",
    title: "Complete RO Sediment + Carbon + Membrane Filter Change",
    category: "Filtration",
    priceInr: 3499,
    priceDisplay: "₹3,499",
    durationMinutes: 60,
    durationDisplay: "60 min",
    defaultOrder: 5,
    recencyOrder: 5,
    warranty: "90-day component & seal warranty",
    shortDescription:
      "Full annual filter overhaul using factory-sealed, QR-verified sediment, pre-carbon, post-carbon, and high-rejection membrane stages.",
    inclusions: [
      "Customer-scanned QR authenticity check on factory seals",
      "Sediment, carbon flush & high-TDS 80 GPD membrane swap",
      "Storage tank UV/food-grade rinse & final TDS calibration",
    ],
  },
  {
    id: "svc-comprehensive-amc",
    slug: "comprehensive-annual-maintenance-contract-amc",
    title: "Comprehensive Annual Maintenance Contract (AMC)",
    category: "AMC",
    priceInr: 4999,
    priceDisplay: "₹4,999/yr",
    durationMinutes: 60,
    durationDisplay: "3 Scheduled Visits",
    defaultOrder: 6,
    recencyOrder: 6,
    warranty: "365-day comprehensive coverage",
    shortDescription:
      "Year-round protection covering all scheduled filter changes, monsoon pre-filter flushes, membrane care, and unlimited emergency callouts.",
    inclusions: [
      "3 scheduled visits/year (1 visit every 4 months) + unlimited priority breakdowns",
      "All inline sediment, carbon & RO membrane replacements included",
      "Digital TDS & mineral balance log maintained per visit",
    ],
  },
];

export const CORE_SERVICE_TRACKS = [
  {
    tag: "Diagnostics",
    title: "Emergency Leakage & Breakdown Repair",
    description:
      "Rapid inspection for booster pump pressure drops, dripping solenoid valves, internal tube pinholes, tank overflow, and electronic controller beeps with transparent flat diagnostic pricing.",
    ctaLabel: "Book ₹299 Inspection",
    serviceTitle: "Standard RO Inspection & Leakage Diagnostics",
  },
  {
    tag: "Filtration",
    title: "Genuine Serialized Filter Changes",
    description:
      "On-site replacement of polypropylene sediment stages, activated coconut-shell carbon blocks, and 80 GPD membranes featuring customer-scanned serial QR codes before installation.",
    ctaLabel: "Book ₹1,499 Filter Service",
    serviceTitle: "Complete RO Sediment + Carbon + Membrane Filter Change",
  },
  {
    tag: "Maintenance",
    title: "Comprehensive Annual AMC Plans",
    description:
      "3 scheduled visits/year (1 visit every 4 months), monsoon pre-filter flushes, and unlimited zero-visitation-fee emergency callouts to hold drinking water TDS safely between 50–120 ppm.",
    ctaLabel: "Explore ₹2,999/yr AMC",
    serviceTitle: "Comprehensive Annual Maintenance Contract (AMC)",
  },
];

export const MUMBAI_RATE_CARD: RateCardRow[] = [
  {
    serviceOrPart: "Standard RO Inspection & Leakage Diagnostics",
    priceDisplay: "₹299",
    estimatedTime: "45 min",
    warranty: "30-day work warranty",
    notes: "Covers 14-point electrical, pump PSI & digital TDS audit",
  },
  {
    serviceOrPart: "Pre-Filter Housing Flush & Deep Clean",
    priceDisplay: "₹399",
    estimatedTime: "35 min",
    warranty: "30-day seal warranty",
    notes: "Includes external bowl descaling & O-ring lubrication",
  },
  {
    serviceOrPart: "RO Purifier Uninstallation or Installation",
    priceDisplay: "₹499",
    estimatedTime: "90 min",
    warranty: "30-day plumbing warranty",
    notes: "Wall-mounting, diverter valve & reject line setup",
  },
  {
    serviceOrPart: "Commercial 25–50 LPH RO System Servicing",
    priceDisplay: "₹299",
    estimatedTime: "90 min",
    warranty: "30-day service warranty",
    notes: "Base inspection & flush for clinics, cafes, and offices",
  },
  {
    serviceOrPart: "Complete Sediment + Carbon + Membrane Filter Change",
    priceDisplay: "₹3,499",
    estimatedTime: "60 min",
    warranty: "90-day part warranty",
    notes: "Factory-sealed serialized stages + final TDS calibration",
  },
  {
    serviceOrPart: "Comprehensive Annual Maintenance Contract (AMC)",
    priceDisplay: "₹4,999/yr",
    estimatedTime: "3 Visits / Yr",
    warranty: "365-day full coverage",
    notes: "Covers filters, membrane & unlimited breakdown visits",
  },
  {
    serviceOrPart: "High-Pressure 100 GPD RO Booster Pump (24V DC)",
    priceDisplay: "₹1,599",
    estimatedTime: "45 min",
    warranty: "6-month replacement warranty",
    notes: "Includes pump pressure calibration (add ₹299 if standalone install)",
  },
  {
    serviceOrPart: "Original 24V / 2.5A RO SMPS Power Adapter",
    priceDisplay: "₹1,249",
    estimatedTime: "20 min",
    warranty: "6-month replacement warranty",
    notes: "Surge-protected supply for high-rise voltage fluctuations",
  },
];

export const VISIT_PROTOCOL_STEPS = [
  {
    step: "01",
    title: "Baseline Digital TDS & Pressure Audit",
    detail:
      "Before unclipping any housing, the technician measures raw kitchen tap TDS (ppm) and purified stream TDS using a calibrated handheld meter, alongside inlet water pressure.",
  },
  {
    step: "02",
    title: "14-Point Electrical & Leakage Trace",
    detail:
      "We test SMPS voltage stability, 24V solenoid valve shutoff, auto-flush restrictor flow, booster pump head pressure, and every 1/4-inch push-fit elbow for micro-pinholes.",
  },
  {
    step: "03",
    title: "Sealed Serialized QR Verification",
    detail:
      "You receive an exact itemized quote first. Any replacement membrane or carbon stage arrives factory-sealed so you scan its serial QR label before opening.",
  },
  {
    step: "04",
    title: "Flush, Sanitize & Final TDS Sign-Off",
    detail:
      "New carbon fines are flushed to drain before entering the membrane, the storage tank is rinsed, and final drinking TDS is re-measured alongside you prior to billing.",
  },
];
