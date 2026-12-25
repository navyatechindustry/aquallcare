import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Info } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BRAND_PROFILES, getBrandBySlug } from "@/data/brands";
import { getProductBySlug, type Product } from "@/data/products";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSingleServiceSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  BTN_OUTLINE_CLASSES,
  GRID_LIFT_WRAPPER_CLASSES,
} from "@/lib/styles";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { UrgentDispatchActions } from "@/components/contact/UrgentDispatchActions";

export const dynamicParams = false;

export function generateStaticParams() {
  return BRAND_PROFILES.map((b) => ({
    brand: b.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand } = await params;
  const profile = getBrandBySlug(brand);
  if (!profile) return {};

  return {
    title: profile.title,
    description: profile.metaDescription,
    alternates: {
      canonical: `/brands/${profile.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS.name,
      title: profile.title,
      description: profile.metaDescription,
      url: `${BUSINESS.domain}/brands/${profile.slug}`,
    },
  };
}

export default async function BrandServicePage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand } = await params;
  const profile = getBrandBySlug(brand);
  if (!profile) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Brands", path: "/brands" },
    { name: `${profile.brandName} RO Service`, path: `/brands/${profile.slug}` },
  ];

  const compatibleProducts = profile.compatibleProductSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSingleServiceSchema({
      name: `${profile.brandName} RO Water Purifier Repair & Maintenance in Mumbai`,
      description: profile.heroSummary,
      priceInr: 299,
      urlPath: `/brands/${profile.slug}`,
      areaServed: ["Mumbai", "Dadar", "Parel", "Sion", "Bandra", "Khar"],
    }),
    buildFaqSchema(profile.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Independent Multi-Brand Service Specialist • Mumbai
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#304B8E]">
              {profile.h1}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1E293B] leading-relaxed">
              {profile.heroSummary}
            </p>

            <UrgentDispatchActions
              source={`brand_${profile.brandName.toLowerCase()}`}
              preFillService="Standard RO Inspection & Leakage Diagnostics"
              preFillBrand={`${profile.brandName} RO Purifier`}
            />

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#DCDAC8] bg-white p-4 text-xs text-[#1E293B]">
              <Info
                className="h-4 w-4 text-[#4688BD] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{BUSINESS.independentDisclaimer}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#304B8E]">
              {profile.brandName} Models Serviced in Mumbai
            </h2>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {profile.modelsSupported.map((model) => (
                <li
                  key={model}
                  className="flex items-center gap-2 rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/45 px-4 py-3 text-sm font-medium text-[#304B8E]"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#4688BD] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{model}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#304B8E] mb-3">
              Common {profile.brandName} Fault Diagnostics &amp; Estimated Costs
            </h2>
            <p className="sm:hidden mb-2 text-xs font-semibold text-[#4688BD]">
              Swipe to see full diagnostics →
            </p>
            <div
              data-lenis-prevent-horizontal
              className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              <div className="min-w-[640px] rounded-xl border border-[#DCDAC8] overflow-hidden bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F0EFE0]/60 border-b border-[#DCDAC8] text-xs font-bold uppercase tracking-wider text-[#304B8E]">
                    <tr>
                      <th scope="col" className="px-4 sm:px-5 py-3.5">
                        Observed Symptom
                      </th>
                      <th scope="col" className="px-4 sm:px-5 py-3.5">
                        Likely Root Cause
                      </th>
                      <th scope="col" className="px-4 sm:px-5 py-3.5">
                        Field Resolution
                      </th>
                      <th scope="col" className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
                        Typical Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCDAC8] bg-white">
                    {profile.commonFaults.map((fault) => (
                      <tr key={fault.symptom}>
                        <th
                          scope="row"
                          className="px-4 sm:px-5 py-4 text-sm font-semibold text-[#304B8E]"
                        >
                          {fault.symptom}
                        </th>
                        <td className="px-4 sm:px-5 py-4 text-sm text-[#1E293B]">
                          {fault.likelyCause}
                        </td>
                        <td className="px-4 sm:px-5 py-4 text-sm text-[#1E293B]">
                          {fault.typicalFix}
                        </td>
                        <td className="px-4 sm:px-5 py-4 text-sm font-semibold text-[#304B8E] whitespace-nowrap">
                          <span className="rounded-full bg-[#83D7EA]/25 px-2.5 py-1 text-xs font-bold text-[#304B8E]">
                            {fault.estimatedCost}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#304B8E]">
                Compatible QR-Verified Spare Parts for {profile.brandName}
              </h2>
              <p className="mt-1 text-sm text-[#1E293B]">
                Order parts directly or include ₹299 Mumbai doorstep installation.
              </p>
            </div>
            <Link
              href="/shop"
              className={`min-h-[48px] gap-1.5 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2 text-sm font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
            >
              Browse full spare-parts shop →
            </Link>
          </div>
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${GRID_LIFT_WRAPPER_CLASSES}`}>
            {compatibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            faqs={profile.faqs}
            heading={`${profile.brandName} RO Repair FAQs in Mumbai`}
          />
        </div>
      </section>

      <section className="py-14 bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineBookingStrip
            heading={`Book Independent ${profile.brandName} Technician in Mumbai`}
          />
        </div>
      </section>
    </>
  );
}
