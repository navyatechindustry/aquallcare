"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { BUSINESS, LOCALITY_NAMES } from "@/data/business";
import { BOOKABLE_SERVICES } from "@/data/services";
import { type BookingPrefill, useBooking } from "@/context/BookingContext";
import { trackCallClick, trackServiceBookingSubmit } from "@/lib/analytics";
import {
  BTN_ICON_CLASSES,
  BTN_NAVY_CLASSES,
  BTN_WHATSAPP_CLASSES,
} from "@/lib/styles";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

function BookingFormBody({ prefill }: { prefill: BookingPrefill }) {
  const formId = useId();
  const [customerName, setCustomerName] = useState("");
  const [locality, setLocality] = useState(prefill.locality || "Dadar");
  const [serviceTitle, setServiceTitle] = useState(
    prefill.serviceTitle || BOOKABLE_SERVICES[3].title
  );
  const [brandOrIssue, setBrandOrIssue] = useState(prefill.brandOrIssue || "");

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const selectedService = BOOKABLE_SERVICES.find(
      (svc) => svc.title === serviceTitle
    );
    const serviceWithPrice = selectedService
      ? `${selectedService.title} (${selectedService.priceDisplay})`
      : serviceTitle;
    trackServiceBookingSubmit({
      service: serviceWithPrice,
      locality,
    });
    const url = buildServiceWhatsAppUrl({
      customerName: customerName.trim(),
      locality,
      brandOrIssue: brandOrIssue.trim(),
      serviceTitle: serviceWithPrice,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form id={formId} onSubmit={handleWhatsAppSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="modal-service"
          className="block text-xs font-semibold text-[#304B8E] mb-1"
        >
          Select Service
        </label>
        <select
          id="modal-service"
          value={serviceTitle}
          onChange={(e) => setServiceTitle(e.target.value)}
          className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#1E293B] focus:border-[#4688BD] focus:outline-none"
        >
          {BOOKABLE_SERVICES.map((svc) => (
            <option key={svc.id} value={svc.title}>
              {svc.title} ({svc.priceDisplay})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="modal-name"
            className="block text-xs font-semibold text-[#304B8E] mb-1"
          >
            Your Name
          </label>
          <input
            id="modal-name"
            type="text"
            required
            autoComplete="name"
            autoFocus
            placeholder="e.g. Rohan Deshmukh"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="clinical-input w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#1E293B] placeholder:text-[#1E293B]/45 focus:border-[#4688BD] focus:outline-none"
          />
          <p className="field-error-msg mt-1 text-xs text-red-600">
            Please enter your name.
          </p>
        </div>

        <div>
          <label
            htmlFor="modal-locality"
            className="block text-xs font-semibold text-[#304B8E] mb-1"
          >
            Mumbai Locality
          </label>
          <select
            id="modal-locality"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#1E293B] focus:border-[#4688BD] focus:outline-none"
          >
            {LOCALITY_NAMES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
            <option value="Other Mumbai Location">Other Mumbai Location</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="modal-issue"
          className="block text-xs font-semibold text-[#304B8E] mb-1"
        >
          Purifier Brand / Issue
        </label>
        <input
          id="modal-issue"
          type="text"
          placeholder="e.g. Kent leaking / low flow"
          value={brandOrIssue}
          onChange={(e) => setBrandOrIssue(e.target.value)}
          className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#1E293B] placeholder:text-[#1E293B]/45 focus:border-[#4688BD] focus:outline-none"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3 overflow-visible">
        <button
          type="submit"
          className={`flex-1 min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white whitespace-nowrap ${BTN_WHATSAPP_CLASSES}`}
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Confirm Booking on WhatsApp</span>
        </button>
        <a
          href={`tel:${BUSINESS.phoneE164}`}
          onClick={() => trackCallClick("booking_dialog")}
          className={`flex-1 min-h-[48px] gap-2 rounded-xl bg-[#304B8E] px-4 py-3 text-sm font-semibold text-white whitespace-nowrap ${BTN_NAVY_CLASSES}`}
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now ({BUSINESS.phoneDisplay})</span>
        </a>
      </div>
    </form>
  );
}

export function BookingDialog() {
  const { isOpen, sessionId, prefill, closeBooking } = useBooking();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for Safari when closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    closeBooking();
  };

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby={titleId}
      onClose={handleClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="clinical-dialog m-auto w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-[#DCDAC8] bg-white p-0 text-[#1E293B] shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#DCDAC8] bg-[#F0EFE0] px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4688BD]">
            60–90 Min Mumbai Dispatch
          </p>
          <h1 id={titleId} className="mt-0.5 text-lg font-bold text-[#304B8E]">
            Book Certified RO Technician
          </h1>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close booking dialog"
          className={`inline-flex h-12 w-12 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#DCDAC8] bg-white text-[#304B8E] hover:border-[#4688BD] ${BTN_ICON_CLASSES}`}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6">
        <BookingFormBody key={sessionId} prefill={prefill} />
      </div>
    </dialog>
  );
}
