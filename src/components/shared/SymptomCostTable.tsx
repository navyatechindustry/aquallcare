import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_SYMPTOM_PREVIEW, RO_FAULT_MATRIX } from "@/data/faults";
import { BTN_OUTLINE_CLASSES } from "@/lib/styles";
import { ExpertReviewBadge } from "./ExpertReviewBadge";

interface SymptomCostTableProps {
  compact?: boolean;
  headingId?: string;
}

export function SymptomCostTable({
  compact = false,
  headingId = "symptom-cost-matrix-heading",
}: SymptomCostTableProps) {
  const rows = compact ? HOME_SYMPTOM_PREVIEW : RO_FAULT_MATRIX;

  return (
    <div id={compact ? undefined : "symptom-cost-matrix"} className="space-y-6">
      <div className="max-w-3xl space-y-3">
        <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
          Mumbai RO Troubleshooting &amp; Repair Guide
        </span>
        <h2
          id={headingId}
          className="text-2xl sm:text-3xl font-bold text-[#304B8E]"
        >
          How Much Does RO Water Purifier Repair Cost in Mumbai?
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-[#1E293B]">
          Standard RO water purifier repair in Mumbai costs ₹299 for a 14-point
          inspection, ₹399 for external pre-filter flushing, ₹499 for shifting or
          installation, ₹1,499 for complete sediment, carbon, and 80 GPD membrane
          replacement, and ₹2,999/year for comprehensive AMC—every visit verified
          with calibrated digital TDS meter checks.
        </p>
        <div className="pt-1">
          <ExpertReviewBadge compact />
        </div>
      </div>

      <div>
        <p className="sm:hidden mb-2 text-xs font-semibold text-[#4688BD]">
          Swipe to see full rates →
        </p>
        <div
          tabIndex={0}
          role="region"
          aria-labelledby={headingId}
          data-lenis-prevent-horizontal
          className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 focus-visible:outline-2 focus-visible:outline-[#4688BD]"
        >
          <div className="rounded-xl border border-[#DCDAC8] bg-white overflow-hidden min-w-[740px]">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Mumbai RO water purifier common problems, root causes,
                transparent repair costs in INR, fix duration, and recommended
                technician action
              </caption>
              <thead className="bg-[#F0EFE0]/70 border-b border-[#DCDAC8] text-xs font-bold uppercase tracking-wider text-[#304B8E]">
                <tr>
                  <th scope="col" className="px-4 py-3.5">
                    Common RO Problem
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Root Cause
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    Transparent Mumbai Cost (₹)
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    Fix Time
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Recommended Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCDAC8]">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-[#F0EFE0]/35"
                  >
                    <th scope="row" className="px-4 py-4 text-sm font-bold text-[#304B8E]">
                      {row.problemTitle}
                    </th>
                    <td className="px-4 py-4 text-sm text-[#1E293B] leading-relaxed">
                      {row.likelyCause}
                    </td>
                    <td className="px-4 py-4 text-sm font-bold tabular-nums text-[#304B8E] whitespace-nowrap">
                      {row.estimateRange}
                    </td>
                    <td className="px-4 py-4 text-sm font-semibold text-[#4688BD] whitespace-nowrap">
                      {row.repairTime}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium text-[#1E293B]">
                      {row.recommendedAction}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {compact ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#1E293B]">
            Showing the 6 most common Mumbai flat callouts. Diagnostic fee
            (₹299) is adjusted toward same-visit repair.
          </p>
          <Link
            href="/services#symptom-cost-matrix"
            className={`min-h-[48px] gap-1.5 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
          >
            <span>See Full 8-Symptom Cost Matrix</span>
            <ArrowRight className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
