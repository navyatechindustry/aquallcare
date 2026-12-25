import { BUSINESS, LOCALITY_NAMES } from "@/data/business";
import { BOOKABLE_SERVICES } from "@/data/services";
import type { FaqItem } from "@/data/faqs";
import type { Product } from "@/data/products";

const SITE_URL = BUSINESS.domain.replace(/\/$/, "");

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BUSINESS.name,
    description:
      "Independent multi-brand RO water purifier repair, doorstep service, calibrated TDS testing, and genuine serialized spare parts in Mumbai.",
    inLanguage: "en-IN",
  };
}

export function buildLocalBusinessSchema(areaServedList?: string[]) {
  const areas = areaServedList?.length
    ? areaServedList
    : [...LOCALITY_NAMES, "Mumbai"];

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: SITE_URL,
    telephone: "+91-9967368098",
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    image: `${SITE_URL}/images/hero-ro-technician.jpg`,
    description:
      "Certified multi-brand RO water purifier repair, annual maintenance contracts, digital TDS calibration, and serialized authentic spare parts in Mumbai.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: areas.map((area) => ({
      "@type": "Place",
      name: area.includes("Mumbai") ? area : `${area}, Mumbai`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: BUSINESS.hoursSchema.days,
        opens: BUSINESS.hoursSchema.opens,
        closes: BUSINESS.hoursSchema.closes,
      },
    ],
  };

  if (BUSINESS.schemaOptional.sameAs.length > 0) {
    schema.sameAs = BUSINESS.schemaOptional.sameAs;
  }

  if (BUSINESS.schemaOptional.aggregateRating) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.schemaOptional.aggregateRating.ratingValue,
      reviewCount: BUSINESS.schemaOptional.aggregateRating.reviewCount,
    };
  }

  return schema;
}

export function buildServiceCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Mumbai RO Water Purifier Repair & Maintenance Services",
    serviceType: "RO Water Purifier Repair and Maintenance",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS.name,
      telephone: "+91-9967368098",
    },
    areaServed: [...LOCALITY_NAMES, "Mumbai"].map((area) => ({
      "@type": "Place",
      name: area === "Mumbai" ? "Mumbai" : `${area}, Mumbai`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Aqua All Care Mumbai RO Service Rate Card",
      itemListElement: BOOKABLE_SERVICES.map((svc) => ({
        "@type": "Offer",
        name: svc.title,
        description: svc.shortDescription,
        priceCurrency: "INR",
        price: svc.priceInr,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/services`,
      })),
    },
  };
}

export function buildSingleServiceSchema(params: {
  name: string;
  description: string;
  priceInr: number;
  urlPath: string;
  areaServed: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: "Water Purifier Repair and Maintenance",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS.name,
      telephone: "+91-9967368098",
    },
    areaServed: params.areaServed.map((area) => ({
      "@type": "Place",
      name: area.includes("Mumbai") ? area : `${area}, Mumbai`,
    })),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: params.priceInr,
      url: `${SITE_URL}${params.urlPath}`,
      availability: "https://schema.org/InStock",
    },
  };
}

export function buildProductSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.fullDescription,
    image: `${SITE_URL}${product.image}`,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "Aqua All Care Verified Spares",
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/shop/${product.slug}`,
      priceCurrency: "INR",
      price: product.priceInr,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: BUSINESS.name,
      },
    },
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}


export const TECHNICAL_REVIEW_DATE = "2026-12-25";

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#vikram-salvi`,
    name: BUSINESS.leadership.author,
    jobTitle: BUSINESS.leadership.role,
    worksFor: {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS.name,
      url: SITE_URL,
    },
    knowsAbout: [
      "RO Water Purifier Repair Mumbai",
      "Digital TDS Meter Calibration",
      "80 GPD Reverse Osmosis Membranes",
      "Anti-Counterfeit Serialized Filter Verification",
      "Multi-Brand Domestic & Commercial RO Maintenance",
    ],
  };
}

export function buildHowToTdsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Aqua All Care Services Digital TDS Calibration & Anti-Counterfeit QR Verification Standard",
    description:
      "Four-step Mumbai field inspection protocol verifying input vs. purified drinking TDS (50–150 ppm) and customer-scanned manufacturer QR seals before billing.",
    totalTime: "PT45M",
    dateModified: TECHNICAL_REVIEW_DATE,
    author: {
      "@id": `${SITE_URL}/#vikram-salvi`,
    },
    reviewedBy: {
      "@id": `${SITE_URL}/#vikram-salvi`,
    },
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Baseline Digital TDS & Pressure Audit",
        text: "Measure raw kitchen tap TDS (ppm) and purified stream TDS using a pre-calibrated digital meter alongside inlet water pressure.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "14-Point Electrical & Leakage Trace",
        text: "Test 24V SMPS voltage stability, solenoid valve shutoff, auto-flush restrictor flow, booster pump PSI, and all push-fit elbows.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Sealed Serialized QR Verification",
        text: "Provide an itemized quote first and let the flat owner scan the factory-sealed QR code on every sediment, carbon, or 80 GPD membrane cartridge before unsealing.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Flush, Sanitize & Final TDS Sign-Off",
        text: "Flush carbon fines to drain before connecting the membrane, rinse the storage tank, and verify 50–120 ppm output alongside the customer prior to billing.",
      },
    ],
  };
}

export function buildReviewedWebPageSchema({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`,
    name,
    description,
    dateModified: TECHNICAL_REVIEW_DATE,
    lastReviewed: TECHNICAL_REVIEW_DATE,
    reviewedBy: {
      "@id": `${SITE_URL}/#vikram-salvi`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}
