"use client";

import { useId, useRef, useState } from "react";
import { CheckCircle2, Clock, IndianRupee, MessageCircle, Phone, Wrench } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { ESTIMATOR_FAULTS } from "@/data/faults";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import {
  BTN_NAVY_CLASSES,
  BTN_PILL_CLASSES,
  BTN_WHATSAPP_CLASSES,
} from "@/lib/styles";
import { buildFaultWhatsAppUrl } from "@/lib/whatsapp";

interface FaultEstimatorProps {
  defaultLocality?: string;
  heading?: string;
  subheading?: string;
}

export function FaultEstimator({
  defaultLocality,
  heading = "3-Tap RO Fault & Cost Estimator",
  subheading = "Tap your purifier symptom below for an instant technical diagnosis, Mumbai repair cost estimate, and direct technician booking.",
}: FaultEstimatorProps) {
  const baseId = useId();
  const [selectedId, setSelectedId] = useState<string>(ESTIMATOR_FAULTS[0].id);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedIndex = Math.max(
    0,
    ESTIMATOR_FAULTS.findIndex((item) => item.id === selectedId)
  );
  const selectedFault = ESTIMATOR_FAULTS[selectedIndex];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = ESTIMATOR_FAULTS.length;
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const target = ESTIMATOR_FAULTS[nextIndex];
      setSelectedId(target.id);
      optionRefs.current[nextIndex]?.focus();
    }
  };

  const whatsappUrl = buildFaultWhatsAppUrl({
    symptom: selectedFault.label,
    estimateRange: selectedFault.estimateRange,
    repairTime: selectedFault.repairTime,
    locality: defaultLocality,
  });

  return (
    <div className="rounded-xl border border-[#DCDAC8] bg-white p-4 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
            <Wrench className="h-3.5 w-3.5 text-[#4688BD]" aria-hidden="true" />
            Instant SXO Fault Diagnosis
          </span>
          <h2
            id={`${baseId}-heading`}
            className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]"
          >
            {heading}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#1E293B] max-w-2xl">
            {subheading}
          </p>
        </div>
        <span className="text-xs font-semibold text-[#4688BD] shrink-0">
          Step 1: Tap Issue → Step 2: Check ₹ Estimate → Step 3: Contact
        </span>
      </div>

      <div
        role="radiogroup"
        aria-labelledby={`${baseId}-heading`}
        className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 py-1 overflow-visible"
      >
        {ESTIMATOR_FAULTS.map((fault, index) => {
          const isSelected = fault.id === selectedFault.id;
          return (
            <button
              key={fault.id}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedId(fault.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`inline-flex min-h-[46px] sm:min-h-[48px] items-center justify-between gap-1.5 rounded-xl border px-3 py-2 text-left text-xs sm:text-sm font-semibold ${BTN_PILL_CLASSES} ${
                isSelected
                  ? "border-[#304B8E] bg-[#304B8E] text-white"
                  : "border-[#DCDAC8] bg-[#F0EFE0]/50 text-[#304B8E] hover:bg-white"
              }`}
            >
              <span className="leading-snug">{fault.label}</span>
              {isSelected ? (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#83D7EA]"
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#4688BD]/60"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-4 sm:mt-5 rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/45 p-4 sm:p-6 min-h-[210px] sm:min-h-[180px] flex flex-col justify-between gap-4 sm:gap-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4688BD]">
              Likely Technical Cause — {selectedFault.label}
            </p>
            <h3 className="text-base sm:text-lg font-bold text-[#304B8E]">
              {selectedFault.problemTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
              {selectedFault.likelyCause}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#DCDAC8] bg-white p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4688BD]">
                <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                Estimated Repair Range
              </p>
              <p className="mt-1.5 text-lg font-bold tabular-nums text-[#304B8E]">
                {selectedFault.estimateRange}
              </p>
            </div>

            <div className="rounded-xl border border-[#DCDAC8] bg-white p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4688BD]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Typical Repair Time
              </p>
              <p className="mt-1.5 text-lg font-bold text-[#304B8E]">
                {selectedFault.repairTime}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#DCDAC8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#1E293B]">
            Recommended action:{" "}
            <strong className="font-semibold text-[#304B8E]">
              {selectedFault.recommendedAction}
            </strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 overflow-visible py-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("fault_estimator")}
              className={`min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp This Fault</span>
            </a>
            <a
              href={`tel:${BUSINESS.phoneE164}`}
              onClick={() => trackCallClick("fault_estimator")}
              className={`min-h-[48px] gap-2 rounded-xl bg-[#304B8E] px-5 py-3 text-sm font-semibold text-white ${BTN_NAVY_CLASSES}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Technician ({BUSINESS.phoneDisplay})</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
