import { ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function ExpertReviewBadge({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/65 px-3.5 ${
        compact ? "py-1.5 text-[11px] sm:text-xs" : "py-2 text-xs sm:text-sm"
      } text-[#1E293B] ${className}`}
    >
      <ShieldCheck
        className="h-4 w-4 shrink-0 text-[#4688BD]"
        aria-hidden="true"
      />
      <span>
        Technically Reviewed by{" "}
        <strong className="font-semibold text-[#304B8E]">
          {BUSINESS.leadership.author}
        </strong>
        , {BUSINESS.leadership.role} • Updated{" "}
        <time dateTime="2026-12">Dec 2026</time>
      </span>
    </div>
  );
}
