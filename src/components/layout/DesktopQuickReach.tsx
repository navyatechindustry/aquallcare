"use client";

import { useState } from "react";
import { Headphones, MessageCircle, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import {
  BTN_ICON_CLASSES,
  BTN_NAVY_CLASSES,
  BTN_WHATSAPP_CLASSES,
} from "@/lib/styles";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

export function DesktopQuickReach() {
  const [open, setOpen] = useState(false);

  return (
    <div className="hidden md:flex flex-col items-end fixed bottom-6 right-6 z-40 overflow-visible">
      {open ? (
        <div
          id="desktop-quick-reach-panel"
          className="mb-3 w-76 rounded-xl border border-[#DCDAC8] bg-white p-5 shadow-xl"
        >
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#DCDAC8]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4688BD]">
                60–90 Min Mumbai Dispatch
              </p>
              <p className="text-sm font-bold text-[#304B8E] mt-0.5">
                Direct Technician Reach
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick reach widget"
              className={`rounded-lg p-1.5 text-[#1E293B] hover:bg-[#F0EFE0] hover:text-[#304B8E] ${BTN_ICON_CLASSES}`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-xs text-[#1E293B] leading-relaxed">
            Reach our Mumbai dispatch team directly ({BUSINESS.hours}).
          </p>

          <div className="mt-3.5 space-y-2.5 overflow-visible">
            <a
              href={`tel:${BUSINESS.phoneE164}`}
              onClick={() => trackCallClick("desktop_quick_reach")}
              className={`flex w-full min-h-[44px] gap-2 rounded-xl bg-[#304B8E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white ${BTN_NAVY_CLASSES}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("desktop_quick_reach")}
              className={`flex w-full min-h-[44px] gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? "desktop-quick-reach-panel" : undefined}
        onClick={() => setOpen((v) => !v)}
        className={`gap-2.5 rounded-full border border-[#83D7EA]/50 bg-[#304B8E] px-4 py-3 text-xs font-semibold text-white shadow-lg ${BTN_NAVY_CLASSES}`}
      >
        <Headphones className="h-4 w-4 text-[#83D7EA]" aria-hidden="true" />
        <span>Quick Reach • {BUSINESS.phoneDisplay}</span>
      </button>
    </div>
  );
}
