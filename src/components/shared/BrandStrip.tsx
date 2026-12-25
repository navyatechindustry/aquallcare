"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BRAND_PROFILES, MULTI_BRAND_NAMES } from "@/data/brands";
import { useBooking } from "@/context/BookingContext";
import { BTN_OUTLINE_CLASSES, BTN_PILL_CLASSES } from "@/lib/styles";

export function BrandStrip() {
  const { openBooking } = useBooking();

  const brandSlugMap = new Map(
    BRAND_PROFILES.map((b) => [b.brandName.toLowerCase(), `/brands/${b.slug}`])
  );

  return (
    <div className="rounded-xl border border-[#DCDAC8] bg-white p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
            Multi-Brand Engineering Expertise
          </span>
          <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
            Domestic &amp; Commercial Purifier Brands Serviced
          </h2>
        </div>
        <Link
          href="/brands"
          className={`min-h-[44px] gap-1.5 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2 text-sm font-semibold text-[#304B8E] shrink-0 ${BTN_OUTLINE_CLASSES}`}
        >
          View brand diagnostics
          <ArrowUpRight className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 py-1 overflow-visible">
        {MULTI_BRAND_NAMES.map((brand) => {
          const href = brandSlugMap.get(brand.toLowerCase());
          if (href) {
            return (
              <Link
                key={brand}
                href={href}
                className={`group flex min-h-[48px] items-center justify-between rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/45 px-4 py-3.5 text-sm font-semibold text-[#304B8E] hover:bg-white hover:text-[#4688BD] ${BTN_PILL_CLASSES}`}
              >
                <span>{brand}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#4688BD] group-hover:text-[#304B8E]"
                  aria-hidden="true"
                />
              </Link>
            );
          }

          return (
            <button
              key={brand}
              type="button"
              onClick={() => openBooking({ brandOrIssue: `${brand} RO Service` })}
              className={`group flex min-h-[48px] items-center justify-between rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/45 px-4 py-3.5 text-left text-sm font-semibold text-[#304B8E] hover:bg-white hover:text-[#4688BD] ${BTN_PILL_CLASSES}`}
            >
              <span>{brand}</span>
              <span className="rounded-full bg-[#83D7EA]/30 px-2 py-0.5 text-[11px] font-semibold text-[#304B8E]">
                Book
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-[#1E293B] leading-relaxed">
        {BUSINESS.independentDisclaimer}
      </p>
    </div>
  );
}
