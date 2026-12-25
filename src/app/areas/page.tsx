import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { BUSINESS, PRIORITY_LOCALITIES } from "@/data/business";
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { CARD_LIFT_CLASSES, GRID_LIFT_WRAPPER_CLASSES } from "@/lib/styles";

export const metadata: Metadata = {
  title:
    "Mumbai RO Service Areas | 12 Priority Dispatch Zones (60 Min Arrival) | Aqua All Care",
  description:
    "60-minute urgent RO technician dispatch in Dadar, Parel, Sion, Prabhadevi, Lower Parel, Wadala, Kurla, Antop Hill, Matunga, Bandra, Khar & Sewri plus all Mumbai wards.",
  alternates: {
    canonical: "/areas",
  },
  openGraph: {
    title: "Mumbai Dispatch Zones — Aqua All Care Services",
    description:
      "Check real-time arrival windows and neighborhood TDS insights across all 12 core Mumbai RO service hubs.",
    url: `${BUSINESS.domain}/areas`,
  },
};

const ZONES: ("Central Mumbai" | "Harbour Line" | "Western Suburbs")[] = [
  "Central Mumbai",
  "Harbour Line",
  "Western Suburbs",
];

export default function AreasPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Mumbai Service Areas", path: "/areas" },
  ];

  return (
    <>
      <JsonLd
        data={[buildBreadcrumbSchema(breadcrumbs), buildLocalBusinessSchema()]}
      />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] pt-6 pb-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.dispatchCore} • {BUSINESS.dispatchAverage}
            </span>
            <h1 className="mt-3 sm:mt-4 text-[1.75rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#304B8E]">
              Mumbai RO Service Coverage &amp; 12 Priority Rapid-Response Hubs
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1E293B] leading-relaxed">
              {BUSINESS.coverageNote} Select your neighborhood below for local
              water TDS insights, verified customer feedback, and instant
              dispatch.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {ZONES.map((zone) => {
            const zoneLocalities = PRIORITY_LOCALITIES.filter(
              (l) => l.zone === zone
            );
            return (
              <div key={zone}>
                <h2 className="text-xl sm:text-2xl font-bold text-[#304B8E] pb-3 border-b border-[#DCDAC8]">
                  {zone} Dispatch Hubs
                </h2>
                <div className={`mt-5 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 ${GRID_LIFT_WRAPPER_CLASSES}`}>
                  {zoneLocalities.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/${loc.slug}`}
                      className={`group flex flex-col justify-between rounded-xl border bg-[#F0EFE0]/45 p-3.5 sm:p-5 hover:bg-white ${CARD_LIFT_CLASSES}`}
                    >
                      <div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <MapPin
                              className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#4688BD] shrink-0"
                              aria-hidden="true"
                            />
                            <h3 className="text-sm sm:text-lg font-bold text-[#304B8E] group-hover:text-[#4688BD] truncate">
                              {loc.name}
                            </h3>
                          </div>
                          <span className="self-start sm:self-auto rounded-full bg-[#83D7EA]/25 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-[#304B8E] whitespace-nowrap">
                            {loc.eta}
                          </span>
                        </div>
                        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#1E293B] line-clamp-2">
                          {loc.shortTag}
                        </p>
                      </div>
                      <span className="mt-3 sm:mt-4 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#4688BD] group-hover:text-[#304B8E]">
                        <span className="truncate">View {loc.name} Guide</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="rounded-xl border border-[#DCDAC8] bg-[#F0EFE0] p-6 sm:p-8">
            <h2 className="text-lg sm:text-xl font-bold text-[#304B8E]">
              Wider Mumbai Ward-Level Coverage
            </h2>
            <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
              Outside the 12 core priority stations above, our mobile technician
              network dispatches within an average 60–90 minute window across
              Colaba, Cuffe Parade, Worli, Byculla, Mahim, Santacruz, Vile
              Parle, Andheri, Chembur, Ghatkopar, Powai, Mulund, and Bhandup.
            </p>
          </div>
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
