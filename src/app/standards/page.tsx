import type { Metadata } from "next";
import Link from "next/link";
import { Gauge, MapPin, QrCode, ShieldCheck } from "lucide-react";
import { BUSINESS, PRIORITY_LOCALITIES } from "@/data/business";
import {
  buildBreadcrumbSchema,
  buildHowToTdsSchema,
  buildLocalBusinessSchema,
  buildPersonSchema,
  buildReviewedWebPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TdsProtocolBlock } from "@/components/shared/TdsProtocolBlock";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { UrgentDispatchActions } from "@/components/contact/UrgentDispatchActions";
import { ExpertReviewBadge } from "@/components/shared/ExpertReviewBadge";
import { MumbaiWaterGuide } from "@/components/shared/MumbaiWaterGuide";
import { VerifiedMetricsBand } from "@/components/shared/VerifiedMetricsBand";
import { CARD_LIFT_CLASSES, GRID_LIFT_WRAPPER_CLASSES } from "@/lib/styles";

export const metadata: Metadata = {
  title:
    "Digital TDS Standard & Anti-Counterfeit QR Protocol | Aqua All Care Mumbai",
  description:
    "How Aqua All Care Services protects Mumbai households against duplicate filters using customer-scanned QR codes, handheld TDS testing, and ward-level rapid dispatch.",
  alternates: {
    canonical: "/standards",
  },
  openGraph: {
    title: "Aqua All Care Standards — Digital TDS & Anti-Counterfeit QR Protocol",
    description:
      "45,000+ Mumbai flats serviced with calibrated before-and-after TDS verification and factory-sealed serialized spare parts.",
    url: `${BUSINESS.domain}/standards`,
  },
};

const QR_STEPS = [
  {
    step: "1",
    title: "Sealed Delivery at Your Kitchen Counter",
    detail:
      "Replacement membranes, carbon blocks, and sediment cartridges never arrive loose in technician toolbags. Every unit remains inside its factory-sealed tamper pouch until your inspection.",
  },
  {
    step: "2",
    title: "Customer-Scanned Serial QR Check",
    detail:
      "Our technician hands the sealed cartridge to you first. Scan the hologram or serial QR batch sticker on your smartphone to verify direct manufacturer batch traceability.",
  },
  {
    step: "3",
    title: "Carbon Fines Flush Before Membrane Lock",
    detail:
      "Before routing water into your membrane or drinking tank, fresh activated coconut-shell carbon stages are flushed to drain so zero carbon dust enters your purified stream.",
  },
  {
    step: "4",
    title: "Dual TDS Reading Sign-Off",
    detail:
      "Input tap TDS vs. purified tank TDS is measured in real time on a calibrated digital meter right beside you prior to issuing the digital invoice.",
  },
];

export default function StandardsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Quality & QR Standards", path: "/standards" },
  ];

  const centralHubs = PRIORITY_LOCALITIES.filter((l) =>
    ["Dadar", "Parel", "Matunga", "Wadala", "Sion", "Bandra", "Khar"].includes(
      l.name
    )
  );

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(breadcrumbs),
          buildLocalBusinessSchema(),
          buildPersonSchema(),
          buildHowToTdsSchema(),
          buildReviewedWebPageSchema({
            path: "/standards",
            name: "Digital TDS Standard & Anti-Counterfeit QR Protocol | Aqua All Care Mumbai",
            description:
              "Digital TDS verification (50–150 ppm ideal band), serialized QR filter authentication, and Mumbai water quality guide reviewed by Vikram Salvi.",
          }),
        ]}
      />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              45,000+ Mumbai Flats Serviced Under Clinical Field Standards
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#304B8E]">
              Our Digital TDS Standard &amp; Anti-Counterfeit QR Protocol
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1E293B] leading-relaxed">
              Mumbai households deserve verifiable drinking water safety—not
              opaque technician guesswork or duplicate plastic-wrapped filters.
              Every Aqua All Care visit adheres to a strict four-point clinical
              standard led by{" "}
              <strong className="text-[#304B8E]">
                {BUSINESS.leadership.author}
              </strong>
              .
            </p>
            <div className="mt-5">
              <ExpertReviewBadge />
            </div>
            <UrgentDispatchActions source="standards_hero" />
          </div>
        </div>
      </section>

      {/* Verified Metrics Dark Band */}
      <VerifiedMetricsBand />

      <section
        id="tds-protocol"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-[#304B8E] text-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TdsProtocolBlock compact variant="dark" />
        </div>
      </section>

      <section
        id="qr-verification"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Step-by-Step Verification
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
              How You Verify Every Cartridge Before Installation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {QR_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-xl border border-[#DCDAC8] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#83D7EA] text-xs font-bold text-[#304B8E]">
                    {item.step}
                  </span>
                  <QrCode className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#304B8E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-[#DCDAC8] bg-white p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              <Gauge className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
              Mumbai Source-Water Reference
            </div>
            <h2 className="mt-3 text-xl sm:text-2xl font-bold text-[#304B8E]">
              BMC Municipal Water vs. Borewell &amp; Tanker TDS Calibration
            </h2>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/50 p-5">
                <h3 className="text-base font-bold text-[#304B8E]">
                  BMC Municipal Pipeline Supply (60–160 ppm Raw)
                </h3>
                <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
                  Treated surface water across Central &amp; Western Mumbai arrives
                  low in dissolved salts but picks up iron rust, chlorine, and
                  silt inside aging building tanks. We prevent over-stripping
                  minerals and calibrate output smoothly around{" "}
                  <strong className="text-[#304B8E]">55–95 ppm</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/50 p-5">
                <h3 className="text-base font-bold text-[#304B8E]">
                  Summer Tanker &amp; Borewell Mix (350–1,200+ ppm Raw)
                </h3>
                <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
                  Mixed high-hardness supplies elevate calcium, magnesium, and
                  dissolved solids rapidly. We install genuine high-rejection 80
                  GPD Thin-Film Composite membranes paired with 75+ PSI pumps to
                  maintain safe, sweet drinking water at{" "}
                  <strong className="text-[#304B8E]">65–115 ppm</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="areas"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Ward-Level Dispatch Logistics
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
              Rapid-Response Field Stations Across Central, Harbour &amp;
              Western Lines
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#1E293B]">
              Technicians dispatch from decentralized neighborhood stations so
              emergency leaks don&apos;t stall in cross-city traffic. Core
              stations directly serve Dadar, Parel, Matunga, Wadala, Sion,
              Bandra, and Khar—with full Mumbai coverage from Colaba to Andheri,
              Powai, and Bhandup.
            </p>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${GRID_LIFT_WRAPPER_CLASSES}`}>
            {centralHubs.map((hub) => (
              <Link
                key={hub.slug}
                href={`/${hub.slug}`}
                className={`flex items-center justify-between rounded-xl border bg-[#F0EFE0]/45 p-4 hover:bg-white ${CARD_LIFT_CLASSES}`}
              >
                <div className="flex items-center gap-2">
                  <MapPin
                    className="h-4 w-4 text-[#4688BD]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#304B8E]">
                      {hub.name}
                    </p>
                    <p className="text-xs text-[#1E293B]">{hub.zone}</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#83D7EA]/25 px-2.5 py-0.5 text-xs font-semibold text-[#304B8E]">
                  {hub.eta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="water-guide"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MumbaiWaterGuide />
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
