import type { FaqItem } from "../faqs";

export interface LocalTestimonial {
  author: string;
  microLocation: string;
  serviceDone: string;
  quote: string;
}

export interface LocationProfile {
  name: string;
  slug: string;
  zone: "Central Mumbai" | "Harbour Line" | "Western Suburbs";
  eta: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  subZones: string[];
  heroIntro: string;
  waterSourceSummary: string;
  tdsInsightHeading: string;
  tdsInsightParagraphs: string[];
  tdsBenchmarks: {
    supplyType: string;
    typicalInputTds: string;
    recommendedTarget: string;
  }[];
  serviceCoverageHeading: string;
  serviceCoverageText: string;
  commonLocalIssues: string[];
  testimonials: LocalTestimonial[];
  faqs: FaqItem[];
  neighborSlugs: string[];
}
