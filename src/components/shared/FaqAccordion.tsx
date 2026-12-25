"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/data/faqs";
import { BTN_ICON_CLASSES, BTN_PILL_CLASSES } from "@/lib/styles";

interface FaqAccordionProps {
  faqs: FaqItem[];
  heading?: string;
  subtext?: string;
}

export function FaqAccordion({
  faqs,
  heading = "Frequently Asked Questions",
  subtext,
}: FaqAccordionProps) {
  // Default all answers open in initial render so AEO direct answers are visible in static HTML
  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    faqs.map((_, idx) => idx)
  );
  const baseId = useId();

  const allOpen = openIndices.length === faqs.length;

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const toggleAll = () => {
    setOpenIndices(allOpen ? [] : faqs.map((_, idx) => idx));
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#304B8E]">
            {heading}
          </h2>
          {subtext ? (
            <p className="mt-2 text-sm sm:text-base text-[#1E293B] max-w-2xl">
              {subtext}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className={`inline-flex min-h-[48px] items-center rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/50 px-4 py-2 text-xs font-semibold text-[#304B8E] hover:bg-white hover:text-[#4688BD] ${BTN_PILL_CLASSES}`}
        >
          {allOpen ? "Collapse all answers" : "Expand all answers"}
        </button>
      </div>

      <div className="rounded-xl border border-[#DCDAC8] bg-white divide-y divide-[#DCDAC8]">
        {faqs.map((faq, idx) => {
          const isOpen = openIndices.includes(idx);
          const panelId = `${baseId}-panel-${idx}`;
          const buttonId = `${baseId}-btn-${idx}`;

          return (
            <article key={faq.question} className="px-5 sm:px-6 py-4 sm:py-5">
              <h3 className="text-base sm:text-lg font-semibold text-[#304B8E]">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="group flex min-h-[48px] w-full items-center justify-between gap-4 text-left py-2 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83D7EA] focus-visible:ring-offset-2"
                >
                  <span className="transition-colors group-hover:text-[#4688BD]">
                    {faq.question}
                  </span>
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DCDAC8] bg-[#F0EFE0] text-[#304B8E] group-hover:border-[#4688BD] group-hover:scale-110 group-active:scale-95 ${BTN_ICON_CLASSES}`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={isOpen ? "mt-2.5 pr-8" : "hidden"}
              >
                <p className="text-sm sm:text-base leading-relaxed text-[#1E293B]">
                  {faq.answer}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
