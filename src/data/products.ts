export type ProductCategory =
  | "RO Membranes"
  | "Filter Kits"
  | "Pre-Filter Housings"
  | "Pumps & Electricals"
  | "TDS Meters & Accessories"
  | "AMC Plans";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  priceInr: number;
  priceDisplay: string;
  installAddonPriceInr: number;
  warranty: string;
  featured: boolean;
  serializedQr: boolean;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  shortDescription: string;
  fullDescription: string;
  compatibility: string[];
  specs: ProductSpec[];
  highlights: string[];
}

export const PRODUCT_CATEGORIES: ("All Products" | ProductCategory)[] = [
  "All Products",
  "RO Membranes",
  "Filter Kits",
  "Pre-Filter Housings",
  "Pumps & Electricals",
  "TDS Meters & Accessories",
  "AMC Plans",
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-ro-membrane-80gpd",
    slug: "genuine-80-gpd-ro-membrane",
    sku: "AAC-MEM-80G",
    name: "Genuine 80 GPD High-TDS RO Membrane (Serialized QR)",
    shortName: "80 GPD RO Membrane (Serialized QR)",
    category: "RO Membranes",
    priceInr: 1999,
    priceDisplay: "₹1,999",
    installAddonPriceInr: 299,
    warranty: "6 Months / Performance Guarantee",
    featured: true,
    serializedQr: true,
    image: "/images/products/ro-membrane-80gpd.jpg",
    imageAlt:
      "Genuine 80 GPD High-TDS spiral-wound RO membrane cartridge with serialized QR verification label",
    seoTitle: "80 GPD RO Membrane (₹1,999) | Aqua All Care Mumbai",
    seoDescription:
      "High-rejection QR-sealed 80 GPD TFC RO membrane for 150–2,000 ppm Mumbai borewell & BMC water. Compatible with Kent & Aquaguard. Optional ₹299 fit.",
    shortDescription:
      "High-rejection thin-film composite membrane engineered for 150–2,000 ppm Mumbai borewell, tanker, and mixed BMC water.",
    fullDescription:
      "Factory-sealed 80 GPD spiral-wound Thin-Film Composite (TFC) membrane built to reject heavy dissolved salts, hardness, and rust spikes common across Mumbai overhead tanks and tanker blends. Features an individual customer-scannable serial QR batch seal to prevent duplicate market counterfeits.",
    compatibility: [
      "Kent (Grand, Pride, Ace, Maxx)",
      "Aquaguard (Select, Geneus, Enhance RO)",
      "Livpure (Pep Pro, Glo, Touch)",
      "Pureit & Universal Standard 1812 Housings",
    ],
    specs: [
      { label: "Flow Capacity", value: "80 GPD (~12–15 LPH)" },
      { label: "Max Input TDS", value: "Up to 2,000 ppm" },
      { label: "Salt Rejection", value: "96% – 98% stabilized" },
      { label: "Housing Size", value: "Standard 1812 (11.75\" x 1.8\")" },
      { label: "Verification", value: "Serialized Manufacturer QR Seal" },
    ],
    highlights: [
      "Delivers crisp 50–100 ppm output when calibrated with matching flow restrictor",
      "Vacuum-sealed dry shelf packaging preserves membrane shelf life",
      "Zero carbon dust or chemical preservatives required on flush",
    ],
  },
  {
    id: "prod-4-stage-kit",
    slug: "complete-4-stage-ro-filter-kit",
    sku: "AAC-KIT-4STG",
    name: "Complete 4-Stage RO Filter Replacement Kit (Sediment + Pre-Carbon + Post-Carbon + UF)",
    shortName: "Complete 4-Stage RO Filter Kit",
    category: "Filter Kits",
    priceInr: 2350,
    priceDisplay: "₹2,350",
    installAddonPriceInr: 299,
    warranty: "90 Days / Seal Authenticity Guarantee",
    featured: true,
    serializedQr: true,
    image: "/images/products/4-stage-filter-kit.jpg",
    imageAlt:
      "Complete 4-stage inline RO filter kit including sediment, pre-carbon, post-carbon, and UF cartridges",
    seoTitle: "Complete 4-Stage RO Filter Kit (₹2,350) | Aqua All Care",
    seoDescription:
      "Factory-sealed 4-stage inline RO filter kit (Sediment, Pre-Carbon, Post-Carbon, UF) with elbows for Kent & Livpure. Optional ₹299 Mumbai fitting.",
    shortDescription:
      "Complete inline cartridge bundle (Sediment, Pre-Carbon, Post-Carbon, Hollow-Fiber UF) with push-fit elbows.",
    fullDescription:
      "Designed for standard annual preventive servicing in Mumbai homes where monsoon silt and residual chlorine rapidly exhaust carbon beds. Each inline cartridge arrives factory-capped with serialized QR tracking and coconut-shell activated carbon for sweet, odor-free drinking water.",
    compatibility: [
      "Universal Under-Sink & Wall-Mount RO+UV+UF",
      "Kent Compatible Inline Systems",
      "Livpure & Blue Star Inline Models",
      "AO Smith & ZeroB Standard Inline Setups",
    ],
    specs: [
      { label: "Included Stages", value: "Sediment + Pre-Carbon + Post-Carbon + UF" },
      { label: "Carbon Media", value: "Acid-Washed Coconut Shell GAC" },
      { label: "Connector Port", value: "1/4\" Quick-Connect Push-Fit" },
      { label: "Filter Life", value: "6,000 Litres or 12 Months" },
      { label: "Verification", value: "Individual Batch Serial QR" },
    ],
    highlights: [
      "Includes 4 push-fit elbows and 2m food-grade tubing for leak-free swap",
      "Hollow-fiber 0.01-micron UF stage blocks fine turbidity and cysts",
      "Eliminates chlorine taste and stale storage tank odor",
    ],
  },
  {
    id: "prod-prefilter-housing",
    slug: "universal-10-inch-prefilter-housing-kit",
    sku: "AAC-PFH-102",
    name: "Universal 10\" Pre-Filter Housing + 2 Spun Cartridges",
    shortName: "10\" Pre-Filter Housing + 2 Spun Kit",
    category: "Pre-Filter Housings",
    priceInr: 499,
    priceDisplay: "₹499",
    installAddonPriceInr: 299,
    warranty: "6 Months Housing Seal Warranty",
    featured: true,
    serializedQr: true,
    image: "/images/products/prefilter-housing-kit.jpg",
    imageAlt:
      "Universal 10-inch pre-filter housing bowl with two 5-micron polypropylene spun sediment cartridges and spanner wrench",
    seoTitle: "10\" Pre-Filter Housing + Spun Kit (₹499) | Aqua All Care",
    seoDescription:
      "Heavy-duty 10-inch outer RO pre-filter bowl, wrench, bracket & two 5-micron spun filters for all domestic RO brands. Optional ₹299 Mumbai fitting.",
    shortDescription:
      "Heavy-duty 10-inch outer pre-filter bowl, mounting bracket, spanner wrench, and two 5-micron spun cartridges.",
    fullDescription:
      "Essential first line of defense against rust flakes from galvanized risers and monsoon sediment in Mumbai residential societies. Protects internal RO pumps and membranes by trapping suspended particles before water enters the purifier cabinet.",
    compatibility: [
      "All Wall-Mounted & Under-Counter RO Purifiers",
      "Kent, Aquaguard, Pureit, Livpure, Faber",
      "1/4\" or 3/8\" Inlet Plumbing Lines",
    ],
    specs: [
      { label: "Bowl Length", value: "Standard 10 Inch" },
      { label: "Micron Rating", value: "5 Micron Polypropylene Spun (x2)" },
      { label: "Body Material", value: "Food-Grade Virgin Polypropylene" },
      { label: "Max Operating PSI", value: "120 PSI burst-tested" },
      { label: "Accessories", value: "Spanner Wrench, Bracket, 2 Elbows" },
    ],
    highlights: [
      "Double O-ring thread sealing prevents weeping leaks behind kitchen sinks",
      "Includes 1 spare spun cartridge for rapid mid-monsoon swap",
      "Translucent frosted casing lets you spot rust buildup visually",
    ],
  },
  {
    id: "prod-tds-meter",
    slug: "calibrated-digital-tds-meter",
    sku: "AAC-ACC-TDS1",
    name: "Calibrated Digital TDS Water Quality Meter",
    shortName: "Calibrated Digital TDS Meter",
    category: "TDS Meters & Accessories",
    priceInr: 399,
    priceDisplay: "₹399",
    installAddonPriceInr: 299,
    warranty: "6 Months Sensor Warranty",
    featured: true,
    serializedQr: false,
    image: "/images/products/digital-tds-meter.jpg",
    imageAlt:
      "Minimalist handheld calibrated digital TDS water quality meter showing 048 ppm on LCD screen",
    seoTitle: "Calibrated Digital TDS Meter (₹399) | Aqua All Care",
    seoDescription:
      "Handheld calibrated digital TDS & temperature tester (0–9,990 ppm) with ATC for checking RO purified drinking water purity across Mumbai homes.",
    shortDescription:
      "Factory-calibrated handheld digital TDS & temperature tester (0–9,990 ppm) so you can verify your RO output anytime.",
    fullDescription:
      "The exact pocket verification standard used by Aqua All Care field technicians across Mumbai. Check your kitchen tap raw TDS versus purified drinking water TDS in 3 seconds, with automatic temperature compensation (ATC) and hold button.",
    compatibility: [
      "Universal Drinking Water Testing",
      "RO, UV, UF, Aquarium & Hydroponics",
    ],
    specs: [
      { label: "Measurement Range", value: "0 – 9,990 ppm (mg/L)" },
      { label: "Accuracy", value: "±2% Full Scale (Pre-Calibrated)" },
      { label: "Compensation", value: "Automatic Temperature (ATC)" },
      { label: "Power", value: "2 x 1.5V LR44 Button Cells (Included)" },
      { label: "Auto Shutoff", value: "After 5 Minutes Idle" },
    ],
    highlights: [
      "Know instantly when your RO membrane needs replacement (>150 ppm spike)",
      "Hold button locks reading for clear glass-side inspection",
      "Includes protective leatherette carry sleeve",
    ],
  },
  {
    id: "prod-booster-pump",
    slug: "high-pressure-100-gpd-booster-pump",
    sku: "AAC-ELC-P100",
    name: "High-Pressure 100 GPD RO Booster Pump (24V DC)",
    shortName: "100 GPD RO Booster Pump (24V)",
    category: "Pumps & Electricals",
    priceInr: 1599,
    priceDisplay: "₹1,599",
    installAddonPriceInr: 299,
    warranty: "6 Months Replacement Warranty",
    featured: false,
    serializedQr: true,
    image: "/images/products/booster-pump-100gpd.jpg",
    imageAlt:
      "Compact 100 GPD 24V DC high-pressure RO diaphragm booster pump with quick-connect ports",
    seoTitle: "100 GPD RO Booster Pump (₹1,599) | Aqua All Care Mumbai",
    seoDescription:
      "Low-noise copper-winding 24V DC 100 GPD RO booster pump for low overhead-tank water pressure in Mumbai flats. Optional ₹299 technician fitting.",
    shortDescription:
      "Low-noise copper-winding 24V DC diaphragm booster pump built for low overhead-tank gravity pressure in Mumbai flats.",
    fullDescription:
      "Top-floor Mumbai apartments often suffer weak inlet tap pressure (<10 PSI), causing slow purified water output and continuous drain water waste. This heavy-duty 100 GPD diaphragm pump boosts membrane feed pressure above 75 PSI quietly and reliably.",
    compatibility: [
      "Kent, Aquaguard, Livpure & Standard Domestic ROs",
      "Compatible with 24V / 2.5A SMPS Adapters",
      "Supports 75 GPD, 80 GPD & 100 GPD Membranes",
    ],
    specs: [
      { label: "Rated Voltage", value: "24V DC (1.8A – 2.2A load)" },
      { label: "Working Pressure", value: "70 – 90 PSI (Max 125 PSI)" },
      { label: "Open Flow", value: "1.6 LPM" },
      { label: "Winding", value: "100% Pure Copper Motor Coil" },
      { label: "Ports", value: "3/8\" Female Thread + 1/4\" Elbows" },
    ],
    highlights: [
      "Self-priming suction up to 2 meters even with weak municipal supply",
      "Rubberized anti-vibration base minimizes cabinet hum",
      "Serialized motor housing seal for 6-month replacement coverage",
    ],
  },
  {
    id: "prod-smps-adapter",
    slug: "original-24v-smps-power-adapter",
    sku: "AAC-ELC-SMPS",
    name: "Original 24V / 2.5A RO SMPS Power Adapter",
    shortName: "24V / 2.5A RO SMPS Power Adapter",
    category: "Pumps & Electricals",
    priceInr: 1249,
    priceDisplay: "₹1,249",
    installAddonPriceInr: 299,
    warranty: "6 Months Replacement Warranty",
    featured: false,
    serializedQr: true,
    image: "/images/products/smps-adapter-24v.jpg",
    imageAlt:
      "Matte black 24V 2.5A RO SMPS power supply adapter with Indian 2-pin plug and DC lead",
    seoTitle: "24V 2.5A RO SMPS Adapter (₹1,249) | Aqua All Care",
    seoDescription:
      "Surge-protected 24V DC 2.5A RO SMPS power adapter for Kent, Aquaguard, Pureit, Livpure & ZeroB purifiers. Optional ₹299 Mumbai technician fitting.",
    shortDescription:
      "Surge-protected 24V DC 2.5A power supply engineered to prevent pump stalling and controller resets.",
    fullDescription:
      "Wide voltage swings during monsoon grid switching frequently burn out under-spec 1.5A RO power supplies. Our 24V / 2.5A switched-mode power supply delivers clean, regulated DC current with thermal and short-circuit cutoffs.",
    compatibility: [
      "All 24V DC Domestic RO Purifiers (75–100 GPD)",
      "Kent, Aquaguard, Pureit, Livpure, ZeroB",
    ],
    specs: [
      { label: "Input Voltage", value: "100V – 280V AC, 50/60Hz" },
      { label: "Output Rating", value: "24V DC / 2.5A Regulated" },
      { label: "Protection", value: "Over-Voltage, Surge & Short-Circuit" },
      { label: "Plug Standard", value: "IS-1293 Indian 2-Pin Molded" },
      { label: "Cable Length", value: "1.5 Meters Insulated Lead" },
    ],
    highlights: [
      "Cool-running high-efficiency transformer prevents cabinet overheating",
      "Supports both booster pump and solenoid valve simultaneous draw",
      "Fixes intermittent ticking or dead-display power faults",
    ],
  },
  {
    id: "prod-solenoid-valve",
    slug: "heavy-duty-solenoid-valve-24v",
    sku: "AAC-ELC-SV24",
    name: "Heavy-Duty Solenoid Valve (SV) 24V DC",
    shortName: "24V DC RO Solenoid Valve (SV)",
    category: "Pumps & Electricals",
    priceInr: 349,
    priceDisplay: "₹349",
    installAddonPriceInr: 299,
    warranty: "6 Months Warranty",
    featured: false,
    serializedQr: true,
    image: "/images/products/solenoid-valve-24v.jpg",
    imageAlt:
      "Precision heavy-duty 24V DC RO solenoid valve with twin 1/4-inch push-fit connectors",
    seoTitle: "24V DC RO Solenoid Valve (₹349) | Aqua All Care Mumbai",
    seoDescription:
      "Heavy-duty 24V DC normally-closed RO solenoid valve (SV) that stops drain-pipe water wastage when your tank is full. Optional ₹299 Mumbai fitting.",
    shortDescription:
      "Precision 24V normally-closed water shutoff valve that stops continuous drain-pipe wastage when your tank is full.",
    fullDescription:
      "When an RO purifier keeps dripping out of the reject drain pipe even after turning off, a jammed or scaled solenoid valve is almost always the culprit. Built with a non-corrosive brass-core plunger and quick-connect 1/4-inch ports.",
    compatibility: [
      "All 24V DC RO Systems with 1/4\" Tubing",
      "Kent, Aquaguard, Pureit, Livpure, Faber",
    ],
    specs: [
      { label: "Operating Voltage", value: "24V DC (Normally Closed)" },
      { label: "Port Size", value: "1/4\" Push-Fit Quick Connect" },
      { label: "Pressure Rating", value: "0 – 120 PSI" },
      { label: "Coil Type", value: "Moisture-Sealed Copper Encapsulated" },
      { label: "Fluid Temp", value: "Up to 45°C" },
    ],
    highlights: [
      "Stops non-stop reject drain leakage when tank float triggers full",
      "Low-wattage coil stays cool during long purification cycles",
      "Directional flow arrow embossed for mistake-free fitting",
    ],
  },
  {
    id: "prod-alkaline-mineral",
    slug: "alkaline-mineral-cartridge",
    sku: "AAC-FLT-ALK",
    name: "Alkaline Mineral Cartridge (pH & Mineral Enhancer)",
    shortName: "Alkaline Mineral pH Cartridge",
    category: "Filter Kits",
    priceInr: 549,
    priceDisplay: "₹549",
    installAddonPriceInr: 299,
    warranty: "6 Months Cartridge Life",
    featured: false,
    serializedQr: true,
    image: "/images/products/alkaline-mineral-cartridge.jpg",
    imageAlt:
      "Inline alkaline pH and mineral enhancer RO filter cartridge with quick-connect push-fit ends",
    seoTitle: "Alkaline Mineral Cartridge (₹549) | Aqua All Care",
    seoDescription:
      "Post-membrane alkaline pH & mineral enhancer cartridge restoring calcium and magnesium for smooth taste (pH 7.5–8.5). Optional ₹299 Mumbai fit.",
    shortDescription:
      "Restores essential calcium & magnesium minerals and balances RO water pH between 7.5 and 8.5 for smoother taste.",
    fullDescription:
      "Reverse osmosis strips excess salts cleanly, sometimes leaving water slightly acidic in taste. Fitted post-membrane, this ceramic bio-mineral inline cartridge gently elevates pH into the crisp 7.5–8.5 range and adds bio-available Calcium and Magnesium.",
    compatibility: [
      "Universal Add-On for Any Domestic RO System",
      "Standard 1/4\" Post-Membrane Inline Placement",
    ],
    specs: [
      { label: "Target pH Output", value: "7.5 – 8.5 Balanced Alkaline" },
      { label: "Media Blend", value: "Calcite, Tourmaline & Magnesium Balls" },
      { label: "Service Capacity", value: "4,000 – 5,000 Litres (~12 Months)" },
      { label: "Port Fitting", value: "1/4\" Integrated Push-Fit" },
    ],
    highlights: [
      "Eliminates flat or slightly sour taste in soft BMC water zones",
      "Add-on clip mounts neatly inside or alongside any RO cabinet",
      "Food-grade virgin ABS ultrasonic-welded housing",
    ],
  },
  {
    id: "prod-pipe-fittings",
    slug: "food-grade-ro-pipe-fittings-kit",
    sku: "AAC-ACC-PIPE5",
    name: "Food-Grade 1/4\" RO Pipe (5 Meters) + Push-Fit Elbows Kit",
    shortName: "5m Food-Grade RO Pipe & Elbows Kit",
    category: "TDS Meters & Accessories",
    priceInr: 249,
    priceDisplay: "₹249",
    installAddonPriceInr: 299,
    warranty: "6 Months Leak Guarantee",
    featured: false,
    serializedQr: false,
    image: "/images/products/ro-pipe-fittings-kit.jpg",
    imageAlt:
      "5-meter coiled food-grade white 1/4-inch RO tubing roll with quick-connect push-fit elbow and tee fittings",
    seoTitle: "5m Food-Grade RO Pipe Kit (₹249) | Aqua All Care Mumbai",
    seoDescription:
      "Food-grade 1/4-inch 5-meter RO pipe roll with 6 push-fit elbows, tees & locking clips for leak-free Mumbai installations. Optional ₹299 fitting.",
    shortDescription:
      "NSF-grade flexible 1/4-inch LLDPE tubing (5m) plus 6 quick-connect push-fit elbows, tees, and locking clips.",
    fullDescription:
      "Brittle, sun-hardened, or pinched kitchen sink pipes cause sudden overnight kitchen flooding. Replace aged inlet and drain lines cleanly with virgin food-grade LLDPE tubing and heavy-grip push-fit fittings.",
    compatibility: [
      "All Domestic RO, UV & Under-Sink Water Purifiers",
      "Standard 1/4\" (6.35mm) Outer Diameter Ports",
    ],
    specs: [
      { label: "Tubing Length", value: "5 Meters Continuous Coil" },
      { label: "Outer Diameter", value: "1/4 Inch (6.35mm) Standard" },
      { label: "Material", value: "Virgin Food-Grade LLDPE (BPA-Free)" },
      { label: "Included Fittings", value: "4 Elbows + 2 Straight Connectors + Clips" },
    ],
    highlights: [
      "Zero plastic smell or leaching even in warm kitchen lofts",
      "EPDM double-lip collets grip securely up to 120 PSI",
      "Ideal kit for flat relocation or sink-side pipe cleanups",
    ],
  },
  {
    id: "prod-annual-amc",
    slug: "annual-comprehensive-amc-plan",
    sku: "AAC-AMC-365",
    name: "Annual Comprehensive AMC Plan (All Filters + 3 Visits)",
    shortName: "Annual Comprehensive AMC Plan",
    category: "AMC Plans",
    priceInr: 4999,
    priceDisplay: "₹4,999",
    installAddonPriceInr: 0,
    warranty: "365 Days Full Coverage",
    featured: false,
    serializedQr: true,
    image: "/images/products/amc-annual-plan.jpg",
    imageAlt:
      "Aqua All Care Services Annual Comprehensive AMC Plan package with filter kit and technical audit card",
    seoTitle: "Annual Comprehensive RO AMC (₹4,999) | Aqua All Care",
    seoDescription:
      "12-month Mumbai RO AMC covering 3 scheduled visits/year (1 every 4 months), all serialized filter & membrane changes & unlimited breakdown calls.",
    shortDescription:
      "Complete 12-month Mumbai protection: 3 scheduled visits/year (1 visit every 4 months), all serialized filter/membrane replacements, and unlimited callouts.",
    fullDescription:
      "Stop worrying about surprise filter bills or sudden weekend purifier breakdowns. Our comprehensive ₹4,999/year AMC covers 3 scheduled visits/year (1 visit every 4 months), full Sediment + Carbon + 80 GPD Membrane replacement, and unlimited urgent technician visits across Mumbai with zero visitation charges.",
    compatibility: [
      "Kent, Aquaguard, Pureit, Livpure, AO Smith, Blue Star, Faber, ZeroB",
      "All Domestic Storage & Under-Sink RO+UV+UF Purifiers",
    ],
    specs: [
      { label: "Scheduled Visits", value: "3 Visits/Year (1 Every 4 Months)" },
      { label: "Emergency Visits", value: "Unlimited Free Breakdown Callouts" },
      { label: "Parts Included", value: "Spun, Sediment, Carbon, Post-Carbon & RO Membrane" },
      { label: "Dispatch Priority", value: "60–90 Min Priority Queue" },
      { label: "Verification", value: "Serialized QR Checks + Digital TDS Log" },
    ],
    highlights: [
      "Zero technician inspection or visitation fees for a full 365 days",
      "Includes pre-monsoon external housing flush to save your membrane",
      "Installation & activation included (no extra ₹299 fee)",
    ],
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
