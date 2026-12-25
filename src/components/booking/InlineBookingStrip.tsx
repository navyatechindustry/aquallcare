"use client";

import { useId, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS, LOCALITY_NAMES } from "@/data/business";
import { trackCallClick, trackServiceBookingSubmit } from "@/lib/analytics";
import { BTN_NAVY_CLASSES, BTN_WHATSAPP_CLASSES } from "@/lib/styles";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

interface InlineBookingStripProps {
  defaultLocality?: string;
  heading?: string;
  subheading?: string;
}

export function InlineBookingStrip({
  defaultLocality = "Dadar",
  heading = "Book Instant Doorstep Technician Dispatch",
  subheading = "Open all 7 days (09:00 AM – 07:00 PM). ₹299 inspection & digital TDS check across Mumbai.",
}: InlineBookingStripProps) {
  const formId = useId();
  const [customerName, setCustomerName] = useState("");
  const [locality, setLocality] = useState(defaultLocality);
  const [brandOrIssue, setBrandOrIssue] = useState("");

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    trackServiceBookingSubmit({
      service: "Doorstep RO Dispatch",
      locality,
    });
    const url = buildServiceWhatsAppUrl({
      customerName: customerName.trim(),
      locality,
      brandOrIssue: brandOrIssue.trim(),
      serviceTitle: "Doorstep RO Inspection / Service",
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-xl border border-[#DCDAC8] bg-white p-6 sm:p-8 lg:p-10">
      <div className="max-w-2xl mb-6">
        <span className="inline-block rounded-full bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
          60–90 Min Doorstep Arrival • All Mumbai Wards
        </span>
        <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#304B8E]">
          {heading}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#1E293B]">
          {subheading}
        </p>
      </div>

      <form
        id={formId}
        onSubmit={handleWhatsAppSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block text-xs font-semibold text-[#304B8E] mb-1.5"
          >
            Customer Name
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="clinical-input w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/35 px-3.5 py-2.5 text-base sm:text-sm text-[#1E293B] placeholder:text-[#1E293B]/45 focus:border-[#4688BD] focus:bg-white focus:outline-none"
          />
          <p className="field-error-msg mt-1 text-xs text-red-600">
            Please enter your name.
          </p>
        </div>

        <div>
          <label
            htmlFor={`${formId}-locality`}
            className="block text-xs font-semibold text-[#304B8E] mb-1.5"
          >
            Mumbai Locality
          </label>
          <select
            id={`${formId}-locality`}
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/35 px-3.5 py-2.5 text-base sm:text-sm text-[#1E293B] focus:border-[#4688BD] focus:bg-white focus:outline-none"
          >
            {LOCALITY_NAMES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
            <option value="Other Mumbai Location">Other Mumbai Location</option>
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <label
            htmlFor={`${formId}-issue`}
            className="block text-xs font-semibold text-[#304B8E] mb-1.5"
          >
            Purifier Brand / Issue
          </label>
          <input
            id={`${formId}-issue`}
            type="text"
            placeholder="e.g. Aquaguard slow water / filter change"
            value={brandOrIssue}
            onChange={(e) => setBrandOrIssue(e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/35 px-3.5 py-2.5 text-base sm:text-sm text-[#1E293B] placeholder:text-[#1E293B]/45 focus:border-[#4688BD] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row gap-3 pt-1 overflow-visible">
          <button
            type="submit"
            className={`min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Confirm Booking on WhatsApp</span>
          </button>
          <a
            href={`tel:${BUSINESS.phoneE164}`}
            onClick={() => trackCallClick("inline_booking_strip")}
            className={`min-h-[48px] gap-2 rounded-xl bg-[#304B8E] px-5 py-3 text-sm font-semibold text-white ${BTN_NAVY_CLASSES}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now ({BUSINESS.phoneDisplay})</span>
          </a>
        </div>
      </form>
    </div>
  );
}
