"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Droplets,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { getLocationBySlug, type LocationProfile } from "@/data/locations";
import { useBooking } from "@/context/BookingContext";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import { buildLocalityWhatsAppUrl } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RateCardTable } from "@/components/shared/RateCardTable";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { BrandStrip } from "@/components/shared/BrandStrip";
import { LiveDispatchBadge } from "@/components/shared/LiveDispatchBadge";
import { MumbaiWaterGuide } from "@/components/shared/MumbaiWaterGuide";
import { VerifiedMetricsBand } from "@/components/shared/VerifiedMetricsBand";
import {
  BTN_NAVY_CLASSES,
  BTN_OUTLINE_CLASSES,
  BTN_WHATSAPP_CLASSES,
  CARD_LIFT_CLASSES,
  GRID_LIFT_WRAPPER_CLASSES,
} from "@/lib/styles";

export function LocationPageTemplate({
  location,
}: {
  location: LocationProfile;
}) {
  const { openBooking } = useBooking();
  const waLocalityUrl = buildLocalityWhatsAppUrl(location.name);
  const neighbors = location.neighborSlugs
    .map((slug) => getLocationBySlug(slug))
    .filter((l): l is LocationProfile => Boolean(l));

  return (
    <div className="bg-[#F0EFE0]">
      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] pt-6 pb-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Mumbai Areas", path: "/areas" },
              { name: `RO Repair in ${location.name}`, path: `/${location.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <LiveDispatchBadge />

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#304B8E]">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {location.eta} Arrival in {location.name} • {location.zone}
                  </span>
                </span>
                <span className="inline-flex items-center rounded-full border border-[#DCDAC8] bg-white px-3 py-1 text-[11px] sm:text-xs font-bold text-[#304B8E]">
                  From ₹299 Checkup
                </span>
              </div>

              <h1 className="mt-3 sm:mt-4 text-[1.75rem] leading-tight sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#304B8E]">
                {location.h1}
              </h1>

              <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-[#1E293B] leading-relaxed">
                {location.heroIntro}
              </p>

              <div className="mt-4 sm:mt-7 overflow-visible">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 py-1 overflow-visible">
                  <a
                    href={`tel:${BUSINESS.phoneE164}`}
                    onClick={() => trackCallClick(`loc_${location.slug}`)}
                    className={`min-h-[48px] gap-2 rounded-xl bg-[#304B8E] px-3.5 sm:px-5 py-3 text-sm font-semibold text-white whitespace-nowrap ${BTN_NAVY_CLASSES}`}
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="sm:hidden">Call Now</span>
                    <span className="hidden sm:inline">
                      Call {BUSINESS.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={waLocalityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`loc_${location.slug}`)}
                    className={`min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-3.5 sm:px-5 py-3 text-sm font-semibold text-white whitespace-nowrap ${BTN_WHATSAPP_CLASSES}`}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="sm:hidden">WhatsApp</span>
                    <span className="hidden sm:inline">
                      WhatsApp for {location.name}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openBooking({ locality: location.name })}
                    className={`col-span-2 sm:col-auto min-h-[48px] gap-2 rounded-xl border border-[#DCDAC8] bg-white px-4 sm:px-5 py-3 text-sm font-semibold text-[#304B8E] whitespace-nowrap ${BTN_OUTLINE_CLASSES}`}
                  >
                    <span>Book {location.eta} Slot</span>
                  </button>
                </div>
                <p className="mt-2.5 text-xs font-medium text-[#1E293B]">
                  Flat ₹299 diagnostic • Verified TDS check before billing •
                  100% serialized parts
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {location.subZones.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DCDAC8] bg-white px-3 py-1 text-xs font-medium text-[#304B8E]"
                  >
                    <MapPin
                      className="h-3 w-3 text-[#4688BD]"
                      aria-hidden="true"
                    />
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4 rounded-xl border border-[#DCDAC8] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#DCDAC8] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4688BD]">
                  {location.name} Dispatch Desk
                </span>
                <span className="rounded-full bg-[#83D7EA]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#304B8E]">
                  Active Today
                </span>
              </div>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[#1E293B]">Typical Arrival ETA</dt>
                  <dd className="font-bold text-[#304B8E]">{location.eta}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#1E293B]">
                    Inspection &amp; TDS Check
                  </dt>
                  <dd className="font-bold text-[#304B8E]">
                    ₹299 Flat (Adjusted on Repair)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#1E293B]">Local Water Profile</dt>
                  <dd className="text-xs text-[#1E293B] leading-relaxed mt-0.5">
                    {location.waterSourceSummary}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#1E293B]">Service Hours</dt>
                  <dd className="font-semibold text-[#304B8E]">
                    {BUSINESS.hours}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Dark #304B8E Verified Dispatch Highlights Band */}
      <VerifiedMetricsBand
        compact
        metrics={[
          {
            value: location.eta,
            label: `${location.name} Arrival Window`,
            detail: `Rapid technician station covering ${location.zone}`,
            tag: "Dispatch SLA",
          },
          {
            value: "45,000+",
            label: "Mumbai Flats Serviced",
            detail: "Verified doorstep RO servicing & installations across wards",
            tag: "Verified Homes",
          },
          {
            value: "100%",
            label: "Serialized QR Parts",
            detail: "Factory-sealed cartridges verified by your scan before fitting",
            tag: "QR Traceable",
          },
        ]}
      />

      <section
        id="local-tds"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              Local Water &amp; TDS Insight
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#304B8E]">
              {location.tdsInsightHeading}
            </h2>
            {location.tdsInsightParagraphs.map((para, i) => (
              <p
                key={i}
                className="text-sm sm:text-base leading-relaxed text-[#1E293B]"
              >
                {para}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="text-lg font-bold text-[#304B8E]">
                {location.serviceCoverageHeading}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#1E293B]">
                {location.serviceCoverageText}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/60 p-6">
              <h3 className="text-base font-bold text-[#304B8E]">
                Observed {location.name} TDS Benchmarks
              </h3>
              <div className="mt-4 space-y-3">
                {location.tdsBenchmarks.map((row) => (
                  <div
                    key={row.supplyType}
                    className="rounded-xl border border-[#DCDAC8] bg-white p-4 text-xs sm:text-sm"
                  >
                    <p className="font-semibold text-[#304B8E]">
                      {row.supplyType}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[#1E293B] block">Raw Input</span>
                        <span className="font-bold text-[#304B8E]">
                          {row.typicalInputTds}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#1E293B] block">
                          Target Output
                        </span>
                        <span className="font-bold text-[#4688BD]">
                          {row.recommendedTarget}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DCDAC8] bg-white p-6">
              <h3 className="text-base font-bold text-[#304B8E] flex items-center gap-2">
                <Wrench
                  className="h-4 w-4 text-[#4688BD]"
                  aria-hidden="true"
                />
                Common Repairs Handled in {location.name}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#1E293B]">
                {location.commonLocalIssues.map((issue) => (
                  <li key={issue} className="flex items-start gap-2">
                    <ShieldCheck
                      className="h-4 w-4 text-[#4688BD] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-[#DCDAC8] flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/shop"
                  className="text-[#4688BD] hover:text-[#304B8E] hover:underline inline-flex items-center gap-1"
                >
                  <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                  Order QR-Verified Parts
                </Link>
                <Link
                  href="/standards"
                  className="text-[#304B8E] hover:text-[#4688BD] hover:underline"
                >
                  View TDS Calibration Protocol →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-12 pt-2">
              <MumbaiWaterGuide
                compact
                currentLocalityName={location.name}
              />
            </div>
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
              <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
                Upfront {location.name} Pricing
              </span>
              <h2
                id="local-rate-card-heading"
                className="mt-2 text-2xl sm:text-3xl font-bold text-[#304B8E]"
              >
                Transparent RO Service Rate Card for {location.name}
              </h2>
            </div>
            <Link
              href="/services"
              className={`min-h-[48px] gap-1.5 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2 text-sm font-semibold text-[#304B8E] shrink-0 ${BTN_OUTLINE_CLASSES}`}
            >
              View full sortable service catalog →
            </Link>
          </div>
          <RateCardTable headingId="local-rate-card-heading" />
        </div>
      </section>

      <section
        id="reviews"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              Verified Local Visits
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#304B8E]">
              What {location.name} Residents Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {location.testimonials.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/40 p-6"
              >
                <p className="text-sm text-[#1E293B] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-5 pt-4 border-t border-[#DCDAC8]">
                  <p className="text-sm font-bold text-[#304B8E]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#1E293B]">{item.microLocation}</p>
                  <p className="mt-1.5 inline-block rounded-full bg-[#83D7EA]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#304B8E]">
                    {item.serviceDone}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 border-b border-[#DCDAC8] bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            faqs={location.faqs}
            heading={`FAQs: RO Repair & Water Purifier Service in ${location.name}`}
            subtext={`Direct answers on arrival times, TDS readings, and transparent repair rates in ${location.name}, Mumbai.`}
          />
        </div>
      </section>

      <section
        id="booking"
        className="scroll-mt-[76px] md:scroll-mt-[88px] py-14 bg-[#F0EFE0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#304B8E]">
              Nearby Priority Mumbai Dispatch Localities
            </h2>
            <p className="mt-1 text-sm text-[#1E293B]">
              Our field network seamlessly connects {location.name} with
              surrounding neighbourhoods:
            </p>
            <div className={`mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ${GRID_LIFT_WRAPPER_CLASSES}`}>
              {neighbors.map((n) => (
                <Link
                  key={n.slug}
                  href={`/${n.slug}`}
                  className={`group flex items-center justify-between gap-2 rounded-xl border bg-white p-3.5 sm:p-4 ${CARD_LIFT_CLASSES}`}
                >
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-[#304B8E] group-hover:text-[#4688BD] truncate">
                      {n.name}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#1E293B] mt-0.5">
                      ETA: {n.eta}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#4688BD] group-hover:text-[#304B8E]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <BrandStrip />

          <InlineBookingStrip
            defaultLocality={location.name}
            heading={`Book an RO Technician in ${location.name}`}
            subheading={`Priority ${location.eta} dispatch across ${location.subZones
              .slice(0, 3)
              .join(", ")} and nearby blocks.`}
          />
        </div>
      </section>
    </div>
  );
}
