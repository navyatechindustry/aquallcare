"use client";

import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { useBooking } from "@/context/BookingContext";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import {
  BTN_NAVY_CLASSES,
  BTN_OUTLINE_CLASSES,
  BTN_WHATSAPP_CLASSES,
} from "@/lib/styles";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

export function HeroActions() {
  const { openBooking } = useBooking();

  return (
    <div className="mt-4 sm:mt-7 overflow-visible">
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 overflow-visible py-1">
        <a
          href={`tel:${BUSINESS.phoneE164}`}
          onClick={() => trackCallClick("hero")}
          className={`min-h-[48px] gap-2 rounded-xl bg-[#304B8E] px-3.5 sm:px-5 py-3 text-sm font-semibold text-white whitespace-nowrap ${BTN_NAVY_CLASSES}`}
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="sm:hidden">Call Now</span>
          <span className="hidden sm:inline">Call {BUSINESS.phoneDisplay}</span>
        </a>

        <a
          href={DEFAULT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("hero")}
          className={`min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-3.5 sm:px-5 py-3 text-sm font-semibold text-white whitespace-nowrap ${BTN_WHATSAPP_CLASSES}`}
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">WhatsApp Now</span>
        </a>

        <button
          type="button"
          onClick={() => openBooking()}
          className={`col-span-2 sm:col-auto min-h-[48px] gap-2 rounded-xl border border-[#DCDAC8] bg-white px-4 sm:px-5 py-3 text-sm font-semibold text-[#304B8E] whitespace-nowrap ${BTN_OUTLINE_CLASSES}`}
        >
          <CalendarCheck className="h-4 w-4 text-[#4688BD] shrink-0" aria-hidden="true" />
          <span>Book Technician Slot</span>
        </button>
      </div>
      <p className="mt-2.5 text-xs font-medium text-[#1E293B]">
        Flat ₹299 diagnostic • Verified TDS check before billing • 100%
        serialized parts
      </p>
    </div>
  );
}
