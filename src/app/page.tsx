import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { BUSINESS, PRIORITY_LOCALITIES } from "@/data/business";
import { FEATURED_PRODUCTS } from "@/data/products";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import {
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildPersonSchema,
  buildReviewedWebPageSchema,
  buildServiceCatalogSchema,
  buildWebsiteSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BTN_OUTLINE_CLASSES,
  CARD_LIFT_CLASSES,
  GRID_LIFT_WRAPPER_CLASSES,
} from "@/lib/styles";
import { HeroActions } from "@/components/home/HeroActions";
import { ServiceCatalogClient } from "@/components/services/ServiceCatalogClient";
import { CoreTracksGrid } from "@/components/home/CoreTracksGrid";
import { ProductCard } from "@/components/shop/ProductCard";
import { TdsProtocolBlock } from "@/components/shared/TdsProtocolBlock";
import { RateCardTable } from "@/components/shared/RateCardTable";
import { BrandStrip } from "@/components/shared/BrandStrip";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { LiveDispatchBadge } from "@/components/shared/LiveDispatchBadge";
import { FaultEstimator } from "@/components/shared/FaultEstimator";
import { SymptomCostTable } from "@/components/shared/SymptomCostTable";
import { VerifiedMetricsBand } from "@/components/shared/VerifiedMetricsBand";

export const metadata: Metadata = {
  title:
    "RO Water Purifier Repair & Service in Mumbai | 60–90 Min Visit | Aqua All Care",
  description:
    "Certified multi-brand RO repair & genuine filter service in Mumbai. 60–90 min technician dispatch, ₹299 checkup, digital TDS calibration & serialized QR parts. Call +91 9967368098.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Aqua All Care Services | Certified RO Water Purifier Repair in Mumbai",
    description:
      "60–90 min doorstep arrival across Dadar, Parel, Sion, Prabhadevi, Bandra, Khar & all Mumbai wards. Calibrated TDS verification & QR-sealed spares.",
    url: BUSINESS.domain,
  },
};

export default function HomePage() {
  const schemas = [
    buildWebsiteSchema(),
    buildLocalBusinessSchema(),
    buildPersonSchema(),
    buildReviewedWebPageSchema({
      path: "/",
      name: "Aqua All Care Services | Certified RO Water Purifier Repair in Mumbai",
      description:
        "Certified multi-brand RO repair & genuine filter service in Mumbai with 60–90 min doorstep dispatch.",
    }),
    buildServiceCatalogSchema(),
    buildFaqSchema(HOMEPAGE_FAQS),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      {/* 1. Hero Section (Mumbai Doorstep Dispatch) */}
      <section className="bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <LiveDispatchBadge />

              <h1 className="mt-3 sm:mt-5 text-[1.75rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#304B8E]">
                Certified RO Water Purifier Repair &amp; Genuine Filter Service
                in Mumbai
              </h1>

              <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-[#1E293B] leading-relaxed max-w-2xl">
                Multi-brand technicians arrive within 60–90 minutes with digital
                TDS testing and serialized QR parts —{" "}
                <strong className="font-semibold text-[#304B8E]">
                  inspection starting at ₹299
                </strong>
                .
              </p>

              <HeroActions />
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#DCDAC8] bg-white">
                <Image
                  src="/images/hero-ro-technician.jpg"
                  alt="Aqua All Care technician calibrating drinking water TDS with a handheld digital meter beside a wall-mounted RO water purifier in Mumbai"
                  width={1200}
                  height={900}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-auto object-cover"
                />
                <div className="border-t border-[#DCDAC8] bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#304B8E]">
                    Pre- &amp; Post-Service Digital TDS Verification
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#83D7EA]/25 px-2.5 py-0.5 font-semibold text-[#304B8E]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Mumbai Field Standard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Metrics Dark Feature Band (#304B8E) */}
      <VerifiedMetricsBand showTrustPills />

      {/* 2. Interactive Bookable Services Catalog (With Sorting) */}
      <section
        id="services"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 sm:py-16 border-b border-[#DCDAC8] bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
                Bookable Mumbai RO Services
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
                Transparent Doorstep Service Packages
              </h2>
            </div>
            <Link
              href="/services"
              className={`min-h-[48px] gap-2 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#304B8E] shrink-0 ${BTN_OUTLINE_CLASSES}`}
            >
              <span>Filter all services &amp; 90-min workflow</span>
              <ArrowRight className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
            </Link>
          </div>

          <ServiceCatalogClient />
        </div>
      </section>

      {/* 3. Core Service Tracks (3-Column Minimal Grid) */}
      <section className="py-14 sm:py-16 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Three Core Care Tracks
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
              Structured Diagnostics, Authentic Filtration &amp; Year-Round AMC
            </h2>
          </div>
          <CoreTracksGrid />
        </div>
      </section>

      {/* 4. Featured Genuine RO Spare Parts Shop Preview */}
      <section className="py-14 sm:py-16 bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
                Factory-Sealed Spare Parts Store
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
                Best-Selling Serialized RO Filters &amp; TDS Meters
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#1E293B] max-w-2xl">
                Order directly with optional ₹299 doorstep Mumbai technician
                fitting or 1-click WhatsApp checkout.
              </p>
            </div>
            <Link
              href="/shop"
              className={`min-h-[48px] gap-2 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#304B8E] shrink-0 ${BTN_OUTLINE_CLASSES}`}
            >
              <span>View Full Shop (10 Items)</span>
              <ArrowRight className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
            </Link>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${GRID_LIFT_WRAPPER_CLASSES}`}>
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Anti-Counterfeit Protocol & Digital TDS Standard (Dark #304B8E Feature Band) */}
      <section className="py-14 sm:py-16 bg-[#304B8E] text-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TdsProtocolBlock variant="dark" />
        </div>
      </section>

      {/* 6. Transparent Mumbai RO Rate Card Table (AEO/GEO Optimized) */}
      <section
        id="rate-card"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 sm:py-16 border-b border-[#DCDAC8] bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-6">
            <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Fixed Published Pricing
            </span>
            <h2
              id="mumbai-rate-card-heading"
              className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]"
            >
              Transparent Mumbai RO Service &amp; Spare Parts Rate Card
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#1E293B]">
              Every inspection quote is confirmed upfront before any sealed
              cartridge is opened. Inspection fee adjusts toward same-visit
              repairs.
            </p>
          </div>

          <RateCardTable headingId="mumbai-rate-card-heading" />
        </div>
      </section>

      {/* 7. Priority 12 Mumbai Dispatch Zones */}
      <section
        id="areas"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 sm:py-16 border-b border-[#DCDAC8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
                Hyper-Local Mumbai Dispatch Hubs
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
                Priority 60-Minute Dispatch Across 12 Core Mumbai Localities
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#1E293B] max-w-3xl">
                {BUSINESS.coverageNote}
              </p>
            </div>
            <Link
              href="/areas"
              className={`min-h-[48px] gap-2 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#304B8E] shrink-0 ${BTN_OUTLINE_CLASSES}`}
            >
              <span>All Mumbai service zones</span>
              <ArrowRight className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
            </Link>
          </div>

          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ${GRID_LIFT_WRAPPER_CLASSES}`}>
            {PRIORITY_LOCALITIES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className={`group flex flex-col justify-between rounded-xl border bg-[#F0EFE0]/45 p-3.5 sm:p-4 hover:bg-white ${CARD_LIFT_CLASSES}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <MapPin
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#4688BD] shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm sm:text-base font-bold text-[#304B8E] group-hover:text-[#4688BD] truncate">
                      {loc.name}
                    </h3>
                  </div>
                  <span className="self-start rounded-full bg-[#83D7EA]/25 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#304B8E] whitespace-nowrap">
                    {loc.eta}
                  </span>
                </div>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs text-[#1E293B] line-clamp-2 leading-snug">
                  {loc.shortTag}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SXO 3-Tap RO Fault & Cost Estimator */}
      <section className="py-12 sm:py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaultEstimator />
        </div>
      </section>

      {/* 8. Multi-Brand Expertise Strip */}
      <section className="py-14 sm:py-16 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BrandStrip />
        </div>
      </section>

      {/* AIO Symptom-to-Cost Diagnostic Matrix */}
      <section className="py-14 sm:py-16 border-b border-[#DCDAC8] bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SymptomCostTable compact />
        </div>
      </section>

      {/* 9. Answer-First FAQ Section */}
      <section
        id="faq"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 sm:py-16 border-b border-[#DCDAC8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            faqs={HOMEPAGE_FAQS}
            heading="RO Repair & Filter Service FAQs for Mumbai"
            subtext="Clear, verified answers on technician arrival windows, ₹299 diagnostic scope, genuine QR-coded spare parts, and ideal drinking water TDS."
          />
        </div>
      </section>

      {/* 10. Instant Doorstep Booking Strip */}
      <section
        id="booking"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 sm:py-16 bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineBookingStrip />
        </div>
      </section>
    </>
  );
}
