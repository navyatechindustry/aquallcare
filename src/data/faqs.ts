export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "How quickly can an RO technician reach my flat in Mumbai?",
    answer:
      "Our field technicians arrive within 60 minutes across core Central Mumbai zones like Dadar, Parel, Matunga, Sion, Wadala, and Prabhadevi, and average 60 to 90 minutes across Bandra, Khar, Kurla, and wider Mumbai wards. We operate all 7 days between 09:00 AM and 07:00 PM.",
  },
  {
    question: "What is included in your ₹299 RO inspection and diagnostic visit?",
    answer:
      "Our ₹299 diagnostic visit includes a 14-point electrical and plumbing audit, calibrated digital TDS input-versus-output measurement, booster pump PSI pressure check, solenoid valve testing, and leak tracing. You receive an itemized repair estimate before any filter seal is opened, and inspection charges adjust on same-visit repairs.",
  },
  {
    question: "How do I verify that replacement RO filters are genuine and not counterfeit?",
    answer:
      "Every RO membrane, carbon block, and sediment cartridge carried by Aqua All Care Services arrives in tamper-evident factory packaging with a serialized manufacturer QR code. Our technician hands the sealed pack to you first so you scan the QR code yourself before installation begins.",
  },
  {
    question: "Which RO water purifier brands do your technicians repair?",
    answer:
      "As an independent multi-brand service specialist, we repair and service Kent, Aquaguard, Pureit, Livpure, AO Smith, Blue Star, Faber, ZeroB, and commercial 25–50 LPH RO systems. Our service vans stock universal and brand-compatible serialized membranes, pumps, SMPS adapters, and push-fit spares.",
  },
  {
    question: "What should the ideal TDS level be for RO drinking water in Mumbai?",
    answer:
      "Most BMC municipal tap lines in Mumbai deliver 60 to 160 ppm TDS, while society borewell or tanker blends spike between 350 and 1,200+ ppm. We calibrate your purifier’s TDS controller or membrane output to maintain crisp, balanced drinking water safely between 50 and 120 ppm.",
  },
  {
    question: "Does the ₹4,999 Annual Maintenance Contract cover all filters and membranes?",
    answer:
      "Yes. Our ₹4,999 comprehensive annual AMC includes 3 scheduled visits/year (1 visit every 4 months), unlimited emergency breakdown callouts with zero visitation charges, and serialized replacements of spun pre-filters, inline sediment, activated carbon stages, and the 80 GPD RO membrane over 365 days.",
  },
];

export const SERVICES_PAGE_FAQS: FaqItem[] = [
  ...HOMEPAGE_FAQS.slice(0, 4),
  {
    question: "Can I supply my own RO spare parts or buy parts from your shop with installation?",
    answer:
      "Yes. You can order any serialized filter kit, 80 GPD membrane, booster pump, SMPS adapter, or digital TDS meter directly from our shop at aquaallcare.in/shop and tick the ₹299 doorstep Mumbai technician installation add-on at checkout for verified fitting, carbon flushing, and live TDS testing.",
  },
  {
    question: "Do you handle commercial 25 LPH and 50 LPH RO systems for Mumbai offices and clinics?",
    answer:
      "Yes. We service 25 LPH and 50 LPH commercial RO plants in Lower Parel, Parel, BKC, Dadar, and Bandra offices, pathology labs, and cafes. Our ₹299 commercial checkup covers 20-inch jumbo housings, pressure gauges, high-flow booster pumps, and TDS benchmarking.",
  },
];
