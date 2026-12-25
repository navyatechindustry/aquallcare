"use client";

import Link from "next/link";
import {
  ChevronDown,
  Droplets,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { BUSINESS, PRIORITY_LOCALITIES } from "@/data/business";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import {
  BTN_ICON_CLASSES,
  BTN_NAVY_CLASSES,
  BTN_PILL_CLASSES,
  BTN_WHATSAPP_CLASSES,
} from "@/lib/styles";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

const DRAWER_MAIN_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Standards", href: "/standards" },
  { label: "Contact", href: "/contact" },
] as const;

interface MobileNavDrawerProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileNavDrawer({
  open,
  pathname,
  onClose,
}: MobileNavDrawerProps) {
  const [areasOpen, setAreasOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDialogElement>(null);
  const drawerTitleId = useId();
  const areasListId = useId();

  useEffect(() => {
    const dialog = mobileDrawerRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      document.documentElement.style.overflow = "";
      return;
    }

    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const dialog = mobileDrawerRef.current;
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

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/areas") {
      return pathname === "/areas" || pathname.startsWith("/ro-repair-");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <dialog
      ref={mobileDrawerRef}
      id="mobile-nav-drawer"
      data-lenis-prevent
      aria-labelledby={drawerTitleId}
      onClose={() => {
        if (mobileDrawerRef.current) {
          mobileDrawerRef.current.returnValue = "";
        }
        onClose();
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="clinical-drawer lg:hidden ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(22rem,92vw)] border-l border-[#DCDAC8] bg-[#F0EFE0] p-0 text-[#1E293B] shadow-2xl"
    >
      <div className="flex h-full flex-col bg-[#F0EFE0]" data-lenis-prevent>
        <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#DCDAC8] bg-[#F0EFE0] px-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#304B8E] text-white">
              <Droplets className="h-4 w-4 text-[#83D7EA]" aria-hidden="true" />
            </span>
            <span
              id={drawerTitleId}
              className="font-display text-sm font-bold text-[#304B8E]"
            >
              {BUSINESS.name}
            </span>
          </div>
          <button
            type="button"
            onClick={() => mobileDrawerRef.current?.close()}
            aria-label="Close navigation menu"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCDAC8] bg-white text-[#304B8E] hover:border-[#4688BD] ${BTN_ICON_CLASSES}`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
        >
          <nav aria-label="Mobile Navigation" className="grid gap-1.5">
            {DRAWER_MAIN_ITEMS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={onClose}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-base font-semibold ${BTN_PILL_CLASSES} ${
                    active
                      ? "border-[#4688BD] bg-white text-[#304B8E]"
                      : "border-[#DCDAC8]/70 bg-white/75 text-[#304B8E] hover:bg-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="rounded-full bg-[#83D7EA]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#304B8E]">
                      Active
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Collapsible 12 Mumbai Service Areas Accordion */}
          <div className="rounded-xl border border-[#DCDAC8] bg-white overflow-hidden">
            <button
              type="button"
              aria-expanded={areasOpen}
              aria-controls={areasListId}
              onClick={() => setAreasOpen((prev) => !prev)}
              className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-base font-semibold text-[#304B8E]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 text-[#4688BD] shrink-0"
                  aria-hidden="true"
                />
                <span>12 Mumbai Service Areas</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#4688BD] transition-transform duration-200 ${
                  areasOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id={areasListId}
              className={
                areasOpen
                  ? "border-t border-[#DCDAC8] bg-[#F0EFE0]/50 px-3 py-3 space-y-2"
                  : "hidden"
              }
            >
              <div className="grid grid-cols-2 gap-2">
                {PRIORITY_LOCALITIES.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/${loc.slug}`}
                    onClick={onClose}
                    className="flex min-h-[44px] flex-col justify-center rounded-lg border border-[#DCDAC8] bg-white px-3 py-2 text-xs font-semibold text-[#304B8E] active:bg-[#F0EFE0]"
                  >
                    <span className="leading-tight">{loc.name}</span>
                    <span className="mt-0.5 text-[10px] font-semibold text-[#4688BD]">
                      {loc.eta} dispatch
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/areas"
                onClick={onClose}
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#DCDAC8] bg-white px-3 py-2 text-xs font-bold text-[#4688BD]"
              >
                View All Mumbai Service Zones →
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#DCDAC8] bg-white/80 px-4 py-3 text-xs text-[#1E293B]">
            <p className="font-semibold text-[#304B8E]">Working Hours</p>
            <p className="mt-0.5">{BUSINESS.hours}</p>
          </div>
        </div>

        <div className="shrink-0 border-t border-[#DCDAC8] bg-white px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2.5 overflow-visible">
          <a
            href={`tel:${BUSINESS.phoneE164}`}
            onClick={() => trackCallClick("mobile_drawer")}
            className={`min-h-[48px] gap-1.5 rounded-xl bg-[#304B8E] px-3 py-2.5 text-sm font-semibold text-white ${BTN_NAVY_CLASSES}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("mobile_drawer")}
            className={`min-h-[48px] gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2.5 text-sm font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
