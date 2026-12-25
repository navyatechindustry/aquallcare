"use client";

import { ArrowRight, Droplet, ShieldCheck, Wrench } from "lucide-react";
import { CORE_SERVICE_TRACKS } from "@/data/services";
import { useBooking } from "@/context/BookingContext";
import {
  BTN_OUTLINE_CLASSES,
  CARD_LIFT_CLASSES,
  GRID_LIFT_WRAPPER_CLASSES,
} from "@/lib/styles";

const TRACK_ICONS = [Wrench, Droplet, ShieldCheck] as const;

export function CoreTracksGrid() {
  const { openBooking } = useBooking();

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${GRID_LIFT_WRAPPER_CLASSES}`}>
      {CORE_SERVICE_TRACKS.map((track, idx) => {
        const Icon = TRACK_ICONS[idx] ?? Wrench;
        return (
          <article
            key={track.tag}
            className={`flex flex-col justify-between rounded-xl border bg-white p-6 sm:p-7 ${CARD_LIFT_CLASSES}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
                  {track.tag}
                </span>
                <Icon
                  className="h-5 w-5 text-[#4688BD]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#304B8E]">
                {track.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]">
                {track.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#DCDAC8] overflow-visible">
              <button
                type="button"
                onClick={() => openBooking({ serviceTitle: track.serviceTitle })}
                className={`min-h-[48px] gap-2 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2 text-sm font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
              >
                <span>{track.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
