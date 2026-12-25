"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Droplets,
  Menu,
  Phone,
  ShoppingBag,
  X,
} from "lucide-react";
import { useState } from "react";
import { BUSINESS } from "@/data/business";
import { useCart } from "@/context/CartContext";
import { trackCallClick } from "@/lib/analytics";
import {
  BTN_ICON_CLASSES,
  BTN_NAVY_CLASSES,
  BTN_PILL_CLASSES,
} from "@/lib/styles";
import { ScrollProgressBar } from "./ScrollProgressBar";

const DESKTOP_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Standards", href: "/standards" },
  { label: "Areas", href: "/areas" },
  { label: "Contact", href: "/contact" },
] as const;

const loadMobileNavDrawer = () =>
  import("./MobileNavDrawer").then((mod) => mod.MobileNavDrawer);

const MobileNavDrawer = dynamic(loadMobileNavDrawer, {
  ssr: false,
});

const preloadCartDrawer = () => {
  void import("@/components/shop/CartDrawer");
};

export function Header() {
  const pathname = usePathname();
  const { totalCount, hydrated, openDrawer } = useCart();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [hasRequestedMenu, setHasRequestedMenu] = useState(false);

  const mobileMenuOpen = openMenuPath === pathname;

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
            onMouseEnter={preloadCartDrawer}
            onFocus={preloadCartDrawer}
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
            aria-controls={hasRequestedMenu ? "mobile-nav-drawer" : undefined}
            aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
            onMouseEnter={() => void loadMobileNavDrawer()}
            onFocus={() => void loadMobileNavDrawer()}
            onClick={() => {
              setHasRequestedMenu(true);
              setOpenMenuPath((prev) => (prev === pathname ? null : pathname));
            }}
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

      {hasRequestedMenu ? (
        <MobileNavDrawer
          open={mobileMenuOpen}
          pathname={pathname}
          onClose={() => setOpenMenuPath(null)}
        />
      ) : null}
    </header>
  );
}
