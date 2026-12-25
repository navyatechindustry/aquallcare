"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Droplets, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BUSINESS } from "@/data/business";
import { useCart } from "@/context/CartContext";
import { trackCallClick } from "@/lib/analytics";
import {
  BTN_ICON_CLASSES,
  BTN_NAVY_CLASSES,
  BTN_PILL_CLASSES,
} from "@/lib/styles";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Standards", href: "/standards" },
  { label: "Areas", href: "/areas" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const { totalCount, hydrated, openDrawer } = useCart();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);

  const mobileMenuOpen = openMenuPath === pathname;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/areas") {
      return pathname === "/areas" || pathname.startsWith("/ro-repair-");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCDAC8] bg-[#F0EFE0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 rounded-lg py-1"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#304B8E] text-white">
            <Droplets className="h-5 w-5 text-[#83D7EA]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#304B8E]">
              {BUSINESS.name}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-[#1E293B] hidden sm:block">
              Mumbai RO Specialists • 60–90 Min Dispatch
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 overflow-visible"
        >
          {NAV_ITEMS.map((item) => {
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

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 overflow-visible">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open spare parts cart (${hydrated ? totalCount : 0} items)`}
            className={`relative inline-flex min-h-[48px] lg:min-h-0 lg:h-10 items-center gap-1.5 rounded-lg border border-[#DCDAC8] bg-white px-3 text-sm font-medium text-[#304B8E] hover:border-[#4688BD] hover:text-[#4688BD] ${BTN_ICON_CLASSES}`}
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
            className={`hidden sm:inline-flex h-10 gap-2 rounded-full bg-[#304B8E] px-4 text-xs sm:text-sm font-semibold text-white whitespace-nowrap ${BTN_NAVY_CLASSES}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
            onClick={() =>
              setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            className={`inline-flex lg:hidden h-12 w-12 items-center justify-center rounded-lg border border-[#DCDAC8] bg-white text-[#304B8E] hover:border-[#4688BD] ${BTN_ICON_CLASSES}`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-[#DCDAC8] bg-white px-4 py-4"
        >
          <nav aria-label="Mobile Navigation" className="grid gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpenMenuPath(null)}
                  className={`flex min-h-[48px] items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium ${BTN_PILL_CLASSES} ${
                    active
                      ? "bg-[#F0EFE0] text-[#4688BD] font-semibold border-[#DCDAC8]"
                      : "border-transparent text-[#304B8E] hover:bg-[#F0EFE0]/60"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="rounded-full bg-[#83D7EA]/30 px-2 py-0.5 text-[11px] font-semibold text-[#304B8E]">
                      Active
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-[#DCDAC8] flex items-center justify-between text-xs text-[#1E293B]">
            <span>{BUSINESS.hours}</span>
            <a
              href={`tel:${BUSINESS.phoneE164}`}
              onClick={() => trackCallClick("mobile_nav")}
              className="font-semibold text-[#4688BD] hover:text-[#304B8E]"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
