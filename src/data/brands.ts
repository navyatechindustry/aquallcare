import type { FaqItem } from "./faqs";

export interface BrandFault {
  symptom: string;
  likelyCause: string;
  typicalFix: string;
  estimatedCost: string;
}

export interface BrandProfile {
  slug: string;
  brandName: string;
  title: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  modelsSupported: string[];
  commonFaults: BrandFault[];
  compatibleProductSlugs: string[];
  faqs: FaqItem[];
}

export const MULTI_BRAND_NAMES = [
  "Kent",
  "Aquaguard",
  "Pureit",
  "Livpure",
  "AO Smith",
  "Blue Star",
  "Faber",
  "ZeroB",
  "Commercial 25–50 LPH",
] as const;

export const BRAND_PROFILES: BrandProfile[] = [
  {
    slug: "kent-ro-service-mumbai",
    brandName: "Kent",
    title: "Kent RO Service & Repair in Mumbai | 60–90 Min Technician | Aqua All Care",
    metaDescription:
      "Independent Kent RO water purifier repair, filter change, UV lamp & booster pump service in Mumbai. ₹299 inspection, QR-verified parts, 60–90 min arrival.",
    h1: "Kent RO Water Purifier Repair & Service in Mumbai",
    heroSummary:
      "Fast independent multi-brand servicing for Kent Grand+, Pride, Ace, Maxx, Pearl, and Under-Sink Mineral RO purifiers across Mumbai. Certified technicians test your TDS controller, membrane rejection, and UV alarm within 60–90 minutes.",
    modelsSupported: [
      "Kent Grand+ & Grand Star",
      "Kent Pride Plus & Ace",
      "Kent Pearl & Supreme Alkaline",
      "Kent Maxx & Gold UF",
      "Kent Under-Sink & Commercial 25–50 LPH",
    ],
    commonFaults: [
      {
        symptom: "Continuous beeping alarm (UV Fail / Filter Change alert)",
        likelyCause: "UV choke/lamp burnout or internal timer reset due",
        typicalFix: "UV lamp & ballast test, quartz sleeve clean, or timer check",
        estimatedCost: "₹299 inspection + part if required",
      },
      {
        symptom: "Slow storage tank fill despite pump running",
        likelyCause: "Choked 10\" spun pre-filter or scaled 80 GPD RO membrane",
        typicalFix: "Pre-filter housing flush + sediment/membrane swap",
        estimatedCost: "₹399 flush or ₹3,499 full filter change",
      },
      {
        symptom: "Reject drain water flows even when tank is full",
        likelyCause: "24V DC Solenoid Valve (SV) stuck open or worn float microswitch",
        typicalFix: "Float valve adjustment & 24V SV replacement",
        estimatedCost: "₹349 SV part + ₹299 service",
      },
      {
        symptom: "Purified water TDS climbs above 150 ppm",
        likelyCause: "TDS controller bypass screw loose or membrane O-ring rupture",
        typicalFix: "Digital TDS meter recalibration & membrane seal check",
        estimatedCost: "₹299 inspection / ₹1,999 80 GPD membrane",
      },
    ],
    compatibleProductSlugs: [
      "genuine-80-gpd-ro-membrane",
      "complete-4-stage-ro-filter-kit",
      "universal-10-inch-prefilter-housing-kit",
      "heavy-duty-solenoid-valve-24v",
    ],
    faqs: [
      {
        question: "Do you provide independent service for Kent Mineral RO purifiers in Mumbai?",
        answer:
          "Yes. Aqua All Care Services is an independent multi-brand service provider supporting all Kent Mineral RO, RO+UV+UF, and under-sink models across Mumbai. We carry factory-sealed compatible sediment, activated carbon, and 80 GPD high-TDS membranes verified by customer-scanned QR codes alongside before-and-after digital TDS meter validation.",
      },
      {
        question: "Why does my Kent RO keep beeping continuously with a red indicator?",
        answer:
          "Continuous beeping on Kent digital models usually signals an exhausted UV lamp, faulty UV ballast, or low water supply pressure triggering the dry-run sensor. Our technician checks voltage, ballast output, and inlet pressure on-site during a ₹299 diagnostic visit within 60–90 minutes across Mumbai.",
      },
      {
        question: "How often should Kent sediment and carbon filters be changed in Mumbai?",
        answer:
          "In Mumbai flats fed by overhead concrete tanks or seasonal monsoon turbidity, external 10-inch spun cartridges need cleaning or replacement every 4–6 months, while internal inline sediment, coconut-shell carbon, and 80 GPD RO membranes perform reliably for 10–12 months with scheduled care.",
      },
    ],
  },
  {
    slug: "aquaguard-ro-repair-mumbai",
    brandName: "Aquaguard",
    title: "Aquaguard RO Repair & Filter Service Mumbai | 60–90 Min | Aqua All Care",
    metaDescription:
      "Independent Aquaguard RO, UV & Copper/Active RO water purifier repair in Mumbai. ₹299 diagnostics, genuine QR-verified filters & doorstep service.",
    h1: "Aquaguard RO & UV Water Purifier Repair in Mumbai",
    heroSummary:
      "Independent doorstep repair and filter servicing for Aquaguard Aura, Delight, Marvel, Geneus, Enhance, and Dr. Aquaguard models across Mumbai. Our technicians troubleshoot blinking LED errors, weak booster pressure, and i-Filter blockages cleanly on-site.",
    modelsSupported: [
      "Aquaguard Aura & Marvel NXT",
      "Aquaguard Delight & Enhance RO+UV",
      "Aquaguard Geneus & Select",
      "Dr. Aquaguard Classic & Magna",
      "Aquaguard Commercial & Storage Units",
    ],
    commonFaults: [
      {
        symptom: "Red/amber blinking power LED and zero water dispense",
        likelyCause: "24V SMPS voltage dip, low-pressure switch trip, or choked pre-filter",
        typicalFix: "SMPS load check, LPS testing, and external pre-filter flush",
        estimatedCost: "₹299 inspection / ₹1,249 SMPS if faulty",
      },
      {
        symptom: "Metallic or bitter taste after purification",
        likelyCause: "Exhausted activated carbon block or depleted post-carbon cartridge",
        typicalFix: "Inline carbon flush & fresh coconut-shell post-carbon swap",
        estimatedCost: "₹2,350–₹3,499 full cartridge service",
      },
      {
        symptom: "Water leaking underneath wall-mounted cabinet",
        likelyCause: "Cracked push-fit elbow, loose membrane cap O-ring, or tank overflow",
        typicalFix: "Food-grade 1/4\" tubing & push-fit elbow replacement",
        estimatedCost: "₹249 pipe kit + ₹299 service",
      },
      {
        symptom: "Booster pump vibrating loudly against kitchen wall",
        likelyCause: "Worn diaphragm pump bearings or perished rubber damper mounts",
        typicalFix: "100 GPD copper-coil pump service or bracket re-damping",
        estimatedCost: "₹1,599 100 GPD pump + installation",
      },
    ],
    compatibleProductSlugs: [
      "complete-4-stage-ro-filter-kit",
      "high-pressure-100-gpd-booster-pump",
      "original-24v-smps-power-adapter",
      "calibrated-digital-tds-meter",
    ],
    faqs: [
      {
        question: "Are you an official Eureka Forbes service center for Aquaguard?",
        answer:
          "No. Aqua All Care Services is an independent multi-brand RO repair and spare-parts specialist in Mumbai. We service out-of-warranty Aquaguard RO, UV, and RO+UV+MTDS units using high-grade compatible QR-verified cartridges, copper-winding booster pumps, and electrical components backed by digital TDS testing.",
      },
      {
        question: "Can you fix an Aquaguard unit that shows a red blinking light in Mumbai?",
        answer:
          "Yes. A blinking red LED on Aquaguard purifiers commonly points to clogged pre-filters causing low inlet pressure, a 24V SMPS power failure, or an exhausted cartridge timer. Our technician performs a complete electrical, pump PSI, and TDS trace within 60–90 minutes at your doorstep.",
      },
      {
        question: "What does a complete Aquaguard compatible filter change cost?",
        answer:
          "A complete inline sediment, pre-carbon, post-carbon, and serialized 80 GPD RO membrane overhaul for compatible Aquaguard models costs ₹3,499 at your doorstep. This covers full carbon flushing, push-fit joint check, storage tank sanitization, and before-and-after handheld digital TDS meter verification prior to billing.",
      },
    ],
  },
  {
    slug: "pureit-ro-service-mumbai",
    brandName: "Pureit",
    title: "Pureit RO Service & Repair in Mumbai | Doorstep Visit | Aqua All Care",
    metaDescription:
      "Independent Pureit Ultima, Marvella, Copper+ & Eco Water Saver RO service in Mumbai. ₹299 checkup, genuine spare parts & 60–90 min technician dispatch.",
    h1: "Pureit RO Water Purifier Service & Repair in Mumbai",
    heroSummary:
      "Independent rapid repair for Pureit Eco Water Saver, Marvella, Ultima, Copper+, and Vital RO purifiers across Central and Western Mumbai. We clear blocked GKK/filter alerts, restore slow recovery rates, and eliminate cabinet leaks in a single visit.",
    modelsSupported: [
      "Pureit Eco Water Saver RO+UV+MF",
      "Pureit Marvella Slim & Marvella RO",
      "Pureit Ultima Mineral RO+UV",
      "Pureit Copper+ Eco Mineral",
      "Pureit Vital & Classic Under-Sink",
    ],
    commonFaults: [
      {
        symptom: "Purifier locks out with flashing filter indicator",
        likelyCause: "End-of-cycle filter cartridge saturation or flow-sensor scale",
        typicalFix: "Multi-stage filter replacement & flow-sensor flush",
        estimatedCost: "₹2,350–₹3,499 full cartridge service",
      },
      {
        symptom: "Reject water recovery feels excessive or tank fills slowly",
        likelyCause: "Fouled RO membrane or clogged 450/550 cc flow restrictor",
        typicalFix: "80 GPD membrane & matched flow restrictor swap",
        estimatedCost: "₹1,999 membrane + ₹299 fitting",
      },
      {
        symptom: "Tap dispenser dripping when cabinet is full",
        likelyCause: "Worn front dispense tap washer or hairline crack in tap stem",
        typicalFix: "Food-grade front faucet assembly replacement",
        estimatedCost: "₹299 inspection + faucet part",
      },
    ],
    compatibleProductSlugs: [
      "genuine-80-gpd-ro-membrane",
      "universal-10-inch-prefilter-housing-kit",
      "alkaline-mineral-cartridge",
      "food-grade-ro-pipe-fittings-kit",
    ],
    faqs: [
      {
        question: "Do you service Pureit Eco Water Saver and Marvella RO systems in Mumbai?",
        answer:
          "Yes. As an independent multi-brand service team, we troubleshoot and service Pureit Marvella, Eco Water Saver, Ultima, and Copper+ RO units across Mumbai, carrying serialized high-recovery 80 GPD membranes, spun housings, 24V solenoid valves, and calibrated digital TDS meters on every visit.",
      },
      {
        question: "Why has my Pureit RO water started tasting salty or flat?",
        answer:
          "A sudden salty taste means your RO membrane or internal O-ring is letting high-TDS feed water bypass into the storage tank, whereas flat taste indicates exhausted activated carbon or low mineral balance. We measure both streams digitally using a calibrated handheld TDS meter.",
      },
      {
        question: "How much does a Pureit pre-filter cleaning cost in Mumbai?",
        answer:
          "Our external pre-filter housing flush and deep clean costs ₹399 and takes roughly 35 minutes, including O-ring lubrication and inlet TDS audit. If your spun cartridge is choked with Mumbai overhead-tank silt, we carry sealed universal 10-inch 5-micron cartridges ready on the spot.",
      },
    ],
  },
  {
    slug: "livpure-ro-repair-mumbai",
    brandName: "Livpure",
    title: "Livpure RO Repair & Maintenance in Mumbai | 60–90 Min | Aqua All Care",
    metaDescription:
      "Independent Livpure Pep Pro, Glo, Touch & Envy RO repair in Mumbai. ₹299 diagnostics, QR-verified membranes, pump replacement & ₹4,999 AMC plans.",
    h1: "Livpure RO Water Purifier Repair & Service in Mumbai",
    heroSummary:
      "Independent multi-brand repair and scheduled maintenance for Livpure Pep Pro+, Glo, Touch, Bolt, and Envy purifiers across Mumbai. We fix weak pump pressure, solenoid drain leaks, SMPS failures, and clogged sediment stages within 60–90 minutes.",
    modelsSupported: [
      "Livpure Glo & Glo Star RO+UV",
      "Livpure Pep Pro++ & Pep Star",
      "Livpure Touch & Bolt Copper",
      "Livpure Envy+ & Platino",
      "Livpure Zinger & Under-Counter Units",
    ],
    commonFaults: [
      {
        symptom: "Livpure unit has no power lights on wall socket",
        likelyCause: "Failed 24V / 2.5A SMPS power adapter or loose DC connector",
        typicalFix: "Multimeter load test & surge-protected SMPS swap",
        estimatedCost: "₹1,249 SMPS + ₹299 service",
      },
      {
        symptom: "Continuous drain stream even with power plug switched off",
        likelyCause: "Stuck-open 24V solenoid valve diaphragm from calcium grit",
        typicalFix: "Heavy-duty 24V SV replacement & inlet flush",
        estimatedCost: "₹349 SV part + ₹299 service",
      },
      {
        symptom: "Tank takes 3+ hours to fill",
        likelyCause: "Low booster pump PSI (<50 PSI) or sediment-clogged pre-filter",
        typicalFix: "Pre-filter spun swap or 100 GPD booster pump upgrade",
        estimatedCost: "₹399 flush or ₹1,599 pump",
      },
    ],
    compatibleProductSlugs: [
      "original-24v-smps-power-adapter",
      "high-pressure-100-gpd-booster-pump",
      "heavy-duty-solenoid-valve-24v",
      "annual-comprehensive-amc-plan",
    ],
    faqs: [
      {
        question: "Can Aqua All Care service Livpure Pep Pro and Glo RO models out of warranty?",
        answer:
          "Yes. Aqua All Care Services independently repairs all out-of-warranty Livpure RO, UV, and UF purifiers across Mumbai. We carry factory-sealed compatible inline cartridges, 80 GPD membranes, surge-protected 24V SMPS adapters, solenoid valves, and copper-coil booster pumps in every service kit.",
      },
      {
        question: "Why does my Livpure RO keep draining water after the tank fills?",
        answer:
          "Non-stop drain discharge when the storage tank is full is typically caused by a clogged or stuck 24V solenoid valve (SV) diaphragm or a malfunctioning auto-shutoff float microswitch. Our Mumbai technician diagnoses the leak and fits a heavy-duty ₹349 SV on the first visit.",
      },
      {
        question: "Is Livpure covered under your ₹4,999 Annual Maintenance Contract?",
        answer:
          "Yes. Any domestic Livpure RO+UV+UF model can enroll in our ₹4,999/year Comprehensive AMC, which covers 3 scheduled visits/year (1 visit every 4 months), unlimited emergency breakdown support with zero visiting charges, and all serialized sediment, carbon, and membrane filter changes for 365 days.",
      },
    ],
  },
];

export function getBrandBySlug(slug: string): BrandProfile | undefined {
  return BRAND_PROFILES.find((b) => b.slug === slug);
}
