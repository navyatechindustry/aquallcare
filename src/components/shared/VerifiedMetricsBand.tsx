"use client";

import { useState } from "react";
import { CheckCircle2, Clock, QrCode, ShieldCheck } from "lucide-react";
import { BUSINESS, type MetricItem } from "@/data/business";
import { LotteryNumber } from "./LotteryNumber";

export interface VerifiedMetricCard extends MetricItem {
  tag?: string;
}

const DEFAULT_METRICS: VerifiedMetricCard[] = BUSINESS.metrics.map(
  (m, idx) => ({
    ...m,
    tag:
      idx === 0
        ? "Dispatch SLA"
        : idx === 1
          ? "Verified Homes"
          : "QR Traceable",
  })
);

const METRIC_ICONS = [Clock, ShieldCheck, QrCode] as const;

const TRUST_STRIP_PILLS = [
  "60 Min Urgent Dispatch",
  "45,000+ Flats Serviced",
  "100% Serialized QR Parts",
  "Free TDS Check",
] as const;

interface VerifiedMetricsBandProps {
  metrics?: VerifiedMetricCard[];
  showTrustPills?: boolean;
  compact?: boolean;
}

export function VerifiedMetricsBand({
  metrics = DEFAULT_METRICS,
  showTrustPills = false,
  compact = false,
}: VerifiedMetricsBandProps) {
  const [hoverKeys, setHoverKeys] = useState<Record<number, number>>({});

  const replayCard = (idx: number) => {
    setHoverKeys((prev) => ({ ...prev, [idx]: (prev[idx] ?? 0) + 1 }));
  };

  return (
    <section
      aria-label="Verified Mumbai Service Metrics"
      className={`border-y border-[#83D7EA]/20 bg-[#304B8E] text-[#F0EFE0] ${
        compact ? "py-8 sm:py-10" : "py-10 sm:py-14"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 py-2 overflow-visible list-none">
          {metrics.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
            return (
              <li
                key={metric.label}
                onMouseEnter={() => replayCard(idx)}
                className="stat-card stat-card-shine group rounded-2xl border border-[#83D7EA]/30 bg-gradient-to-br from-white/[0.11] to-white/[0.04] p-5 sm:p-6 shadow-[0_6px_18px_-6px_rgba(11,37,69,0.35)]"
              >
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#83D7EA]/35 bg-[#83D7EA]/15 text-[#83D7EA] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {metric.tag ? (
                    <span className="rounded-full border border-[#83D7EA]/35 bg-[#83D7EA]/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#83D7EA]">
                      {metric.tag}
                    </span>
                  ) : null}
                </div>

                <p className="relative z-10 mt-4 text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-[#83D7EA]">
                  <LotteryNumber
                    value={metric.value}
                    replayKey={hoverKeys[idx] ?? 0}
                  />
                </p>

                <p className="relative z-10 mt-2 text-sm sm:text-base font-bold text-white">
                  {metric.label}
                </p>
                <p className="relative z-10 mt-1 text-xs sm:text-sm text-[#F0EFE0]/90 leading-relaxed">
                  {metric.detail}
                </p>
              </li>
            );
          })}
        </ul>

        {showTrustPills ? (
          <ul className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#83D7EA]/20 text-xs sm:text-sm font-semibold text-[#F0EFE0]">
            {TRUST_STRIP_PILLS.map((label) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-[#83D7EA]/25 bg-white/[0.06] px-3.5 py-1.5"
              >
                <CheckCircle2
                  className="h-4 w-4 text-[#83D7EA] shrink-0"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
