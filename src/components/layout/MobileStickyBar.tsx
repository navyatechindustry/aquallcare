"use client";

import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import { BTN_NAVY_CLASSES, BTN_WHATSAPP_CLASSES } from "@/lib/styles";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

export function MobileStickyBar() {
  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#DCDAC8] bg-[#F0EFE0]/95 backdrop-blur-md px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(48,75,142,0.08)]"
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className="grid grid-cols-2 gap-2.5 overflow-visible">
        <a
          href={`tel:${BUSINESS.phoneE164}`}
          onClick={() => trackCallClick("mobile_sticky_bar")}
          className={`min-h-[48px] gap-2 rounded-xl bg-[#304B8E] px-3 py-2.5 text-sm font-semibold text-white active:bg-[#243A73] ${BTN_NAVY_CLASSES}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={DEFAULT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("mobile_sticky_bar")}
          className={`min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-3 py-2.5 text-sm font-semibold text-white active:bg-[#15803D] ${BTN_WHATSAPP_CLASSES}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
