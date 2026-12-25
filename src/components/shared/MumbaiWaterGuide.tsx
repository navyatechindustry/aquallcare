import Link from "next/link";
import { ArrowRight, CalendarClock, Droplets, Gauge, MapPin } from "lucide-react";
import { PRIORITY_LOCALITIES } from "@/data/business";
import { BTN_OUTLINE_CLASSES, BTN_PILL_CLASSES } from "@/lib/styles";
import { ExpertReviewBadge } from "./ExpertReviewBadge";

const TDS_ZONES = [
  {
    band: "Below 30 ppm",
    status: "Over-Demineralized",
    guidance:
      "Flat taste and low alkaline buffering; technicians tune MTDS valves or add a mineral cartridge to restore natural balance.",
    pillClass: "border-[#DCDAC8] bg-[#F0EFE0]",
  },
  {
    band: "50 – 150 ppm",
    status: "Ideal Drinking Water Range",
    guidance:
      "Optimal WHO/BIS palatable balance preserving essential calcium and magnesium ions while blocking heavy metals and dissolved salts.",
    pillClass: "border-[#83D7EA] bg-[#83D7EA]/20",
  },
  {
    band: "450 – 900+ ppm",
    status: "Tanker & Borewell Peak Load",
    guidance:
      "Common in summer tanker blends; demands an 80 GPD high-rejection RO membrane and regular pre-filter housing descaling.",
    pillClass: "border-[#DCDAC8] bg-[#F0EFE0]",
  },
] as const;

const FILTER_INTERVALS = [
  {
    stage: "External 5-Micron Spun Pre-Filter",
    interval: "Every 3–4 Months",
    reason:
      "Captures monsoon turbidity (June–September), ferric pipeline rust, and overhead society tank silt before it scales internal stages.",
  },
  {
    stage: "Sediment & Coconut-Shell Carbon Blocks",
    interval: "Every 8–12 Months",
    reason:
      "Adsorbs free chlorine, chloramines, and seasonal chemical odors from BMC Bhatsa and Upper Vaitarna municipal pipelines.",
  },
  {
    stage: "80 GPD High-TDS RO Membrane",
    interval: "Every 12–18 Months",
    reason:
      "Primary salt rejection barrier; lasts longer on steady municipal supply and compresses toward 12 months with frequent tanker mixing.",
  },
] as const;

interface MumbaiWaterGuideProps {
  compact?: boolean;
  currentLocalityName?: string;
}

export function MumbaiWaterGuide({
  compact = false,
  currentLocalityName,
}: MumbaiWaterGuideProps) {
  if (compact) {
    return (
      <div className="rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/55 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#83D7EA] px-3 py-1 text-xs font-semibold text-[#304B8E]">
            <Droplets className="h-3.5 w-3.5 text-[#4688BD]" aria-hidden="true" />
            Mumbai TDS &amp; Filter Cadence Standard
          </span>
          <span className="text-xs font-bold text-[#304B8E]">
            Target Output: 50–150 ppm
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#304B8E]">
          Recommended {currentLocalityName ?? "Mumbai"} Maintenance Intervals
        </h3>
        <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
          To keep drinking TDS safely in the mineral-rich{" "}
          <strong>50–150 ppm</strong> band across BMC mains and summer tanker
          cycles, replace external spun pre-filters every{" "}
          <strong>3–4 months</strong> (especially during Mumbai monsoon),
          sediment/carbon cartridges every <strong>8–12 months</strong>, and the
          80 GPD membrane every <strong>12–18 months</strong>.
        </p>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-3 overflow-visible">
          <ExpertReviewBadge compact />
          <Link
            href="/standards#mumbai-water-guide"
            className={`min-h-[48px] gap-1.5 rounded-xl bg-white border border-[#DCDAC8] px-4 py-2 text-xs sm:text-sm font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
          >
            <span>Full Mumbai TDS &amp; 12-Hub Water Guide</span>
            <ArrowRight className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div id="mumbai-water-guide" className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
          <Gauge className="h-3.5 w-3.5 text-[#4688BD]" aria-hidden="true" />
          Mumbai Zone Water Quality &amp; TDS Reference
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#304B8E]">
          Mumbai Water Quality &amp; Ideal Drinking TDS Reference Guide
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-[#1E293B]">
          Ideal drinking water TDS in Mumbai sits between 50 and 150 ppm so
          natural calcium and magnesium remain intact while excess salts are
          removed. Depending on whether your building uses direct BMC mains or
          summer tanker water, adjusting filter schedules keeps purified output
          balanced and membranes protected.
        </p>
        <div className="pt-1">
          <ExpertReviewBadge />
        </div>
      </div>

      {/* Ideal TDS spectrum */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TDS_ZONES.map((zone) => (
          <div
            key={zone.band}
            className={`rounded-xl border p-5 ${zone.pillClass}`}
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#4688BD]">
              {zone.status}
            </p>
            <p className="mt-1 text-xl font-extrabold tabular-nums text-[#304B8E]">
              {zone.band}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#1E293B] leading-relaxed">
              {zone.guidance}
            </p>
          </div>
        ))}
      </div>

      {/* 12 Core Mumbai Hubs coverage & BMC vs Tanker behavior */}
      <div className="rounded-xl border border-[#DCDAC8] bg-white p-6 space-y-5">
        <div>
          <h3 className="text-lg font-bold text-[#304B8E]">
            BMC Municipal vs. Overhead &amp; Tanker Behavior Across Our 12 Core
            Hubs
          </h3>
          <p className="mt-1.5 text-sm text-[#1E293B] leading-relaxed">
            Direct BMC municipal feeds in Central Mumbai, Harbour Line, and
            Western Suburbs generally enter between{" "}
            <strong className="text-[#304B8E]">75–180 ppm</strong>, whereas
            aging galvanized risers, monsoon silt, and summer tanker blending
            push feed water to{" "}
            <strong className="text-[#304B8E]">350–900+ ppm</strong>. Select
            your neighborhood hub for localized water insights:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 py-1 overflow-visible">
          {PRIORITY_LOCALITIES.map((loc) => (
            <Link
              key={loc.slug}
              href={`/${loc.slug}`}
              className={`group flex flex-col justify-between rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/40 p-3.5 hover:bg-white ${BTN_PILL_CLASSES}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#304B8E] group-hover:text-[#4688BD]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#4688BD]"
                    aria-hidden="true"
                  />
                  {loc.name}
                </span>
                <span className="text-[11px] font-semibold text-[#4688BD]">
                  {loc.eta}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#1E293B]">{loc.shortTag}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Filter replacement schedule */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <CalendarClock
            className="h-5 w-5 text-[#4688BD]"
            aria-hidden="true"
          />
          <h3 className="text-xl font-bold text-[#304B8E]">
            Recommended Filter Replacement Intervals (Mumbai Water Conditions)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FILTER_INTERVALS.map((item) => (
            <div
              key={item.stage}
              className="rounded-xl border border-[#DCDAC8] bg-white p-5 space-y-2"
            >
              <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-bold text-[#304B8E]">
                {item.interval}
              </span>
              <h4 className="text-base font-bold text-[#304B8E]">
                {item.stage}
              </h4>
              <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
                {item.reason}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
