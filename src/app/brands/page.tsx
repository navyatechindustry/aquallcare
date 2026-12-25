import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BRAND_PROFILES } from "@/data/brands";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BrandStrip } from "@/components/shared/BrandStrip";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { CARD_LIFT_CLASSES, GRID_LIFT_WRAPPER_CLASSES } from "@/lib/styles";

export const metadata: Metadata = {
  title:
    "Multi-Brand RO Water Purifier Repair Mumbai | Kent, Aquaguard, Pureit, Livpure | Aqua All Care",
  description:
    "Independent multi-brand RO repair across Mumbai for Kent, Aquaguard, Pureit, Livpure, AO Smith, Blue Star, Faber, ZeroB & 25–50 LPH commercial plants.",
  alternates: {
    canonical: "/brands",
  },
};

export default function BrandsIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Supported RO Brands", path: "/brands" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Independent Multi-Brand Service Specialists
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#304B8E]">
              RO Water Purifier Brands Repaired Across Mumbai
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1E293B] leading-relaxed">
              Explore fault diagnostics and compatible QR-verified spare parts
              by brand, or book an immediate 60–90 minute inspection visit for
              any domestic or commercial purifier.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${GRID_LIFT_WRAPPER_CLASSES}`}>
            {BRAND_PROFILES.map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className={`group rounded-xl border bg-[#F0EFE0]/45 p-6 hover:bg-white ${CARD_LIFT_CLASSES}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold text-[#304B8E] group-hover:text-[#4688BD]">
                    {brand.brandName} RO Repair &amp; Service
                  </h2>
                  <ArrowRight
                    className="h-4 w-4 text-[#4688BD] group-hover:text-[#304B8E]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
                  {brand.heroSummary}
                </p>
              </Link>
            ))}
          </div>

          <BrandStrip />
          <p className="text-xs text-[#1E293B]">
            {BUSINESS.independentDisclaimer}
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineBookingStrip />
        </div>
      </section>
    </>
  );
}
