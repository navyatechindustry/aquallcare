"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Droplets,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { BUSINESS, PRIORITY_LOCALITIES } from "@/data/business";
import { useCart } from "@/context/CartContext";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import {
  BTN_ICON_CLASSES,
  BTN_NAVY_CLASSES,
  BTN_PILL_CLASSES,
  BTN_WHATSAPP_CLASSES,
} from "@/lib/styles";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";
import { ScrollProgressBar } from "./ScrollProgressBar";

const DESKTOP_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Standards", href: "/standards" },
  { label: "Areas", href: "/areas" },
  { label: "Contact", href: "/contact" },
] as const;

const DRAWER_MAIN_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Standards", href: "/standards" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const { totalCount, hydrated, openDrawer } = useCart();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [areasOpen, setAreasOpen] = useState(false);

  const mobileDrawerRef = useRef<HTMLDialogElement>(null);
  const drawerTitleId = useId();
  const areasListId = useId();

  const mobileMenuOpen = openMenuPath === pathname;

  useEffect(() => {
    const dialog = mobileDrawerRef.current;
    if (!dialog) return;

    if (mobileMenuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileMenuOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.documentElement.style.overflow = "";
      return;
    }

    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileMenuOpen]);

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
    <header className="sticky top-0 z-40 border-b border-[#DCDAC8] bg-[#F0EFE0]/95 backdrop-blur-sm">
      <div className="relative">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 sm:gap-2.5 rounded-lg py-1"
        >
          <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-[#304B8E] text-white">
            <Droplets
              className="h-4 w-4 sm:h-5 sm:w-5 text-[#83D7EA]"
              aria-hidden="true"
            />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-display text-[12px] min-[375px]:text-[13px] min-[390px]:text-sm sm:text-base font-bold tracking-tight text-[#304B8E] whitespace-nowrap">
              {BUSINESS.name}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-[#1E293B] hidden sm:block whitespace-nowrap">
              Mumbai RO Specialists • 60–90 Min Dispatch
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 overflow-visible"
        >
          {DESKTOP_NAV_ITEMS.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg border px-3 py-2 text-sm font-medium whitespace-nowrap ${BTN_PILL_CLASSES} ${
                  active
                    ? "bg-white text-[#4688BD] font-semibold border-[#DCDAC8] underline underline-offset-4"
                    : "border-transparent text-[#304B8E] hover:bg-white hover:text-[#4688BD]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 overflow-visible">
          <a
            href={`tel:${BUSINESS.phoneE164}`}
            onClick={() => trackCallClick("header_mobile_icon")}
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
            className={`inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#DCDAC8] bg-white text-[#304B8E] hover:border-[#4688BD] ${BTN_ICON_CLASSES}`}
          >
            <Phone className="h-4 w-4 text-[#304B8E]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open spare parts cart (${hydrated ? totalCount : 0} items)`}
            className={`relative inline-flex h-11 lg:h-10 items-center gap-1 sm:gap-1.5 rounded-lg border border-[#DCDAC8] bg-white px-2 sm:px-3 text-sm font-medium text-[#304B8E] hover:border-[#4688BD] hover:text-[#4688BD] ${BTN_ICON_CLASSES}`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`inline-flex min-w-5 h-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                hydrated && totalCount > 0
                  ? "bg-[#4688BD] text-white"
                  : "bg-[#83D7EA]/30 text-[#304B8E]"
              }`}
            >
              {hydrated ? totalCount : 0}
            </span>
          </button>

          <a
            href={`tel:${BUSINESS.phoneE164}`}
            onClick={() => trackCallClick("header")}
            className={`hidden md:inline-flex h-10 gap-2 rounded-full bg-[#304B8E] px-4 text-xs sm:text-sm font-semibold text-white whitespace-nowrap ${BTN_NAVY_CLASSES}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
            onClick={() =>
              setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            className={`inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#DCDAC8] bg-white text-[#304B8E] hover:border-[#4688BD] ${BTN_ICON_CLASSES}`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <ScrollProgressBar />
    </div>

      {/* Smooth Slide-Over Mobile Navigation Drawer */}
      <dialog
        ref={mobileDrawerRef}
        id="mobile-nav-drawer"
        data-lenis-prevent
        aria-labelledby={drawerTitleId}
        onClose={() => {
          if (mobileDrawerRef.current) {
            mobileDrawerRef.current.returnValue = "";
          }
          setOpenMenuPath(null);
        }}
        {...({ closedby: "any" } as Record<string, string>)}
        className="clinical-drawer lg:hidden ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(22rem,92vw)] border-l border-[#DCDAC8] bg-[#F0EFE0] p-0 text-[#1E293B] shadow-2xl"
      >
        <div className="flex h-full flex-col bg-[#F0EFE0]" data-lenis-prevent>
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#DCDAC8] bg-[#F0EFE0] px-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#304B8E] text-white">
                <Droplets
                  className="h-4 w-4 text-[#83D7EA]"
                  aria-hidden="true"
                />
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
                    onClick={() => setOpenMenuPath(null)}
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
                      onClick={() => setOpenMenuPath(null)}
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
                  onClick={() => setOpenMenuPath(null)}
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
    </header>
  );
}
