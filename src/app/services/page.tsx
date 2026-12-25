import type { Metadata } from "next";
import { CheckCircle2, Clock } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { VISIT_PROTOCOL_STEPS } from "@/data/services";
import { SERVICES_PAGE_FAQS } from "@/data/faqs";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildPersonSchema,
  buildReviewedWebPageSchema,
  buildServiceCatalogSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceCatalogClient } from "@/components/services/ServiceCatalogClient";
import { RateCardTable } from "@/components/shared/RateCardTable";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { FaultEstimator } from "@/components/shared/FaultEstimator";
import { SymptomCostTable } from "@/components/shared/SymptomCostTable";
import { ExpertReviewBadge } from "@/components/shared/ExpertReviewBadge";

export const metadata: Metadata = {
  title:
    "Mumbai RO Service Packages & Rate Card | ₹299 Checkup | Aqua All Care",
  description:
    "Book certified Mumbai RO repair, pre-filter flush (₹399), RO installation (₹499), complete filter change (₹1,499), or ₹2,999/yr AMC. Filter & sort transparent rates.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "RO Water Purifier Services & Transparent Mumbai Rate Card",
    description:
      "60–90 min technician dispatch across Mumbai. Diagnostics, filter replacements, installation, commercial 25–50 LPH, and AMC plans.",
    url: `${BUSINESS.domain}/services`,
  },
};

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services & Rate Card", path: "/services" },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildLocalBusinessSchema(),
    buildPersonSchema(),
    buildReviewedWebPageSchema({
      path: "/services",
      name: "RO Water Purifier Services & Transparent Mumbai Rate Card",
      description:
        "Certified Mumbai RO repair, pre-filter flush, installation, filter changes, AMC plans, and symptom troubleshooting cost matrix.",
    }),
    buildServiceCatalogSchema(),
    buildFaqSchema(SERVICES_PAGE_FAQS),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.dispatchCore} • {BUSINESS.hours}
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#304B8E]">
              RO Water Purifier Services &amp; Transparent Mumbai Rate Card
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1E293B] leading-relaxed">
              Every service begins with a calibrated handheld TDS check and an
              itemized quote before any sealed cartridge is opened. Filter by
              service category or sort by price below.
            </p>
            <div className="mt-5">
              <ExpertReviewBadge />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-b border-[#DCDAC8] bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaultEstimator />
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]/60"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceCatalogClient showCategoryFilters />
        </div>
      </section>

      <section className="py-14 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Standard Operating Procedure
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
              What Happens During a 90-Minute Technician Visit
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#1E293B]">
              Consistent field checklists ensure zero guesswork, zero counterfeit
              filters, and verified drinking water safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VISIT_PROTOCOL_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/40 p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#83D7EA] text-xs font-bold tabular-nums text-[#304B8E]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#304B8E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="rate-card"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2
                id="services-rate-card-heading"
                className="text-2xl sm:text-3xl font-bold text-[#304B8E]"
              >
                Complete Mumbai RO Rate Card
              </h2>
              <p className="mt-1.5 text-sm text-[#1E293B]">
                Applies uniformly across Dadar, Parel, Sion, Bandra, Khar, and
                all Mumbai wards.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              <CheckCircle2 className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
              Inspection adjusts on same-visit repairs
            </span>
          </div>

          <RateCardTable headingId="services-rate-card-heading" />
        </div>
      </section>

      <section
        id="diagnostics"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SymptomCostTable />
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            faqs={SERVICES_PAGE_FAQS}
            heading="Service & Pricing Questions Answered"
          />
        </div>
      </section>

      <section
        id="booking"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineBookingStrip />
        </div>
      </section>
    </>
  );
}
