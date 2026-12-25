"use client";

import Link from "next/link";
import { Droplets, Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { BUSINESS, PRIORITY_LOCALITIES } from "@/data/business";
import { BRAND_PROFILES } from "@/data/brands";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import { BTN_WHATSAPP_CLASSES } from "@/lib/styles";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-[#DCDAC8] bg-[#304B8E] text-[#F0EFE0] pt-14 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#83D7EA]/25">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#83D7EA]/35 bg-white/10">
                <Droplets className="h-5 w-5 text-[#83D7EA]" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold text-white">
                {BUSINESS.name}
              </span>
            </Link>

            <p className="text-sm text-[#F0EFE0]/90 leading-relaxed">
              Independent multi-brand RO water purifier repair, annual
              maintenance, digital TDS calibration, and factory-sealed QR spare
              parts across Mumbai.
            </p>

            <ul className="space-y-2 text-sm text-[#F0EFE0]">
              <li className="flex flex-wrap items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#83D7EA] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${BUSINESS.phoneE164}`}
                  onClick={() => trackCallClick("footer")}
                  className="inline-flex min-h-[44px] items-center font-semibold text-white hover:text-[#83D7EA] md:min-h-0"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("footer")}
                  className={`min-h-[44px] md:min-h-0 gap-1 rounded-md bg-[#16A34A] px-3 py-1.5 md:px-2.5 md:py-1 text-xs font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#83D7EA] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex min-h-[44px] items-center text-[#F0EFE0]/90 hover:text-[#83D7EA] md:min-h-0"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-[#F0EFE0]/90">
                <Clock className="h-4 w-4 text-[#83D7EA] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.hours}</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-[#F0EFE0]/85 leading-relaxed pt-1">
                <MapPin className="h-4 w-4 text-[#83D7EA] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.coverageNote}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#83D7EA]">
              Navigation
            </h3>
            <ul className="mt-3 md:mt-4 space-y-1 md:space-y-2.5 text-sm text-[#F0EFE0]/90">
              <li>
                <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0">
                  Bookable Services &amp; Rates
                </Link>
              </li>
              <li>
                <Link href="/shop" className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0">
                  Genuine Spare Parts Shop
                </Link>
              </li>
              <li>
                <Link href="/standards" className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0">
                  TDS &amp; QR Standards
                </Link>
              </li>
              <li>
                <Link href="/areas" className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0">
                  Mumbai Dispatch Zones
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0">
                  Urgent Dispatch &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#83D7EA]">
              12 Priority Mumbai Dispatch Localities
            </h3>
            <ul className="mt-3 md:mt-4 grid grid-cols-2 gap-x-4 gap-y-1 md:gap-y-2 text-sm text-[#F0EFE0]/90">
              {PRIORITY_LOCALITIES.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/${loc.slug}`}
                    className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 transition-colors md:min-h-0"
                  >
                    RO Repair {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#83D7EA]">
              Brand Support
            </h3>
            <ul className="mt-3 md:mt-4 space-y-1 md:space-y-2.5 text-sm text-[#F0EFE0]/90">
              {BRAND_PROFILES.map((brand) => (
                <li key={brand.slug}>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0"
                  >
                    {brand.brandName} RO Service
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/brands" className="inline-flex min-h-[44px] items-center hover:text-[#83D7EA] hover:underline underline-offset-4 md:min-h-0">
                  All Brands &amp; Commercial
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 space-y-2 text-xs text-[#F0EFE0]/80">
          <p>{BUSINESS.independentDisclaimer}</p>
          <p className="font-semibold text-white">
            {BUSINESS.footerCopyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
