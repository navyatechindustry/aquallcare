export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface LocalitySummary {
  name: string;
  slug: string;
  zone: "Central Mumbai" | "Harbour Line" | "Western Suburbs";
  eta: string;
  shortTag: string;
}

export const BUSINESS = {
  name: "Aqua All Care Services",
  shortName: "Aqua All Care",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://aquaallcare.in",
  phoneDisplay: "+91 9967368098",
  phoneE164: "+919967368098",
  whatsappDigits: "919967368098",
  email: "aquaallcaremumbai@gmail.com",
  hours: "09:00 AM – 07:00 PM, All 7 Days",
  hoursSchema: {
    opens: "09:00",
    closes: "19:00",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  priceRange: "₹299 - ₹4999",
  dispatchCore: "60 Min Urgent Dispatch",
  dispatchAverage: "90 Min Average Doorstep Arrival",
  coverageNote:
    "Priority rapid-response hubs across Central & Western Mumbai with ward-level dispatch coverage extending from Colaba to Andheri, Powai, and Bhandup.",
  independentDisclaimer:
    "Aqua All Care Services is an independent multi-brand RO water purifier repair, maintenance, and spare-parts provider. Brand names are used strictly to indicate purifier repair and spare-part compatibility.",
  footerCopyright:
    "© 2026 Aqua All Care Services — Certified Water Technician All Mumbai Locations | Rapid Doorstep Service",
  leadership: {
    quote:
      "Every technician calibrates a handheld TDS meter before touching your kitchen tap lines, and we retest the purified stream alongside you before any invoice is issued.",
    author: "Vikram Salvi",
    role: "Head of Technical Field Operations",
  },
  metrics: [
    {
      value: "60–90 Min",
      label: "Average Arrival Window",
      detail: "60 min urgent dispatch in core Central Mumbai zones",
    },
    {
      value: "45,000+",
      label: "Mumbai Flats Serviced",
      detail: "Verified residential & office installations across BMC wards",
    },
    {
      value: "100%",
      label: "Serialized Authentic Parts",
      detail: "Factory-sealed cartridges with customer-scanned QR checks",
    },
  ] as MetricItem[],
  /**
   * Optional verified structured-data enrichment.
   * Populate `sameAs` with live profile URLs (GBP, Justdial, Sulekha, Facebook, Instagram)
   * and `aggregateRating` once verified public review counts are ready.
   */
  schemaOptional: {
    sameAs: [] as string[],
    aggregateRating: null as {
      ratingValue: string;
      reviewCount: string;
    } | null,
  },
} as const;

export const PRIORITY_LOCALITIES: LocalitySummary[] = [
  {
    name: "Dadar",
    slug: "ro-repair-dadar",
    zone: "Central Mumbai",
    eta: "45–60 min",
    shortTag: "Shivaji Park, Dadar TT & Hindu Colony",
  },
  {
    name: "Parel",
    slug: "ro-repair-parel",
    zone: "Central Mumbai",
    eta: "45–60 min",
    shortTag: "Lalbaug, Parel Village & KEM Belt",
  },
  {
    name: "Sion",
    slug: "ro-repair-sion",
    zone: "Central Mumbai",
    eta: "45–60 min",
    shortTag: "Sion Circle, GTB Nagar & Colonies",
  },
  {
    name: "Prabhadevi",
    slug: "ro-repair-prabhadevi",
    zone: "Central Mumbai",
    eta: "50–65 min",
    shortTag: "Siddhivinayak & Century Bazaar",
  },
  {
    name: "Lower Parel",
    slug: "ro-repair-lower-parel",
    zone: "Central Mumbai",
    eta: "50–65 min",
    shortTag: "Kamala Mills & Palladium Towers",
  },
  {
    name: "Wadala",
    slug: "ro-repair-wadala",
    zone: "Harbour Line",
    eta: "45–60 min",
    shortTag: "New Cuffe Parade & Bhakti Park",
  },
  {
    name: "Kurla",
    slug: "ro-repair-kurla",
    zone: "Central Mumbai",
    eta: "60–75 min",
    shortTag: "BKC Border, Nehru Nagar & West",
  },
  {
    name: "Antop Hill",
    slug: "ro-repair-antop-hill",
    zone: "Harbour Line",
    eta: "45–60 min",
    shortTag: "CGS Colony Sectors 1–7 & TT Road",
  },
  {
    name: "Matunga",
    slug: "ro-repair-matunga",
    zone: "Central Mumbai",
    eta: "45–60 min",
    shortTag: "Five Gardens & King's Circle",
  },
  {
    name: "Bandra",
    slug: "ro-repair-bandra",
    zone: "Western Suburbs",
    eta: "60–80 min",
    shortTag: "Pali Hill, Carter Rd & BKC",
  },
  {
    name: "Khar",
    slug: "ro-repair-khar",
    zone: "Western Suburbs",
    eta: "60–80 min",
    shortTag: "Khar Danda, 14th–16th Rd & Link Rd",
  },
  {
    name: "Sewri",
    slug: "ro-repair-sewri",
    zone: "Harbour Line",
    eta: "50–65 min",
    shortTag: "Sewri Cross Rd & Atal Setu Approach",
  },
];

export const LOCALITY_NAMES = PRIORITY_LOCALITIES.map((l) => l.name);
