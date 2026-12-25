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

export function UrgentDispatchActions({
  source,
  preFillService,
  preFillBrand,
}: {
  source: string;
  preFillService?: string;
  preFillBrand?: string;
}) {
  const { openBooking } = useBooking();

  return (
    <div className="mt-6 overflow-visible">
      <div className="flex flex-wrap gap-3 py-1 overflow-visible">
        <a
          href={`tel:${BUSINESS.phoneE164}`}
          onClick={() => trackCallClick(source)}
          className={`min-h-[48px] gap-2 rounded-xl bg-[#304B8E] px-5 py-3 text-sm font-semibold text-white ${BTN_NAVY_CLASSES}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call {BUSINESS.phoneDisplay}</span>
        </a>
        <a
          href={DEFAULT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick(source)}
          className={`min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Technician</span>
        </a>
        <button
          type="button"
          onClick={() =>
            openBooking({
              serviceTitle: preFillService,
              brandOrIssue: preFillBrand,
            })
          }
          className={`min-h-[48px] gap-2 rounded-xl border border-[#DCDAC8] bg-white px-5 py-3 text-sm font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
        >
          <CalendarCheck className="h-4 w-4 text-[#4688BD]" aria-hidden="true" />
          <span>Book via WhatsApp</span>
        </button>
      </div>
      <p className="mt-3 text-xs font-medium text-[#1E293B]">
        Flat ₹299 diagnostic • Verified digital TDS check before billing • 100%
        serialized parts
      </p>
    </div>
  );
}
