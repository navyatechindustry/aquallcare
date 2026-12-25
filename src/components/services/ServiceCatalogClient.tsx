"use client";

import { useMemo, useState } from "react";
import { Check, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import {
  BOOKABLE_SERVICES,
  type BookableService,
  type ServiceCategory,
} from "@/data/services";
import { useBooking } from "@/context/BookingContext";
import { trackWhatsAppClick } from "@/lib/analytics";
import {
  BTN_OCEAN_CLASSES,
  BTN_PILL_CLASSES,
  BTN_WHATSAPP_CLASSES,
  CARD_LIFT_CLASSES,
  GRID_LIFT_WRAPPER_CLASSES,
} from "@/lib/styles";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

type ServiceSortOption =
  | "default"
  | "most_recent"
  | "price_asc"
  | "price_desc";

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Diagnostics",
  "Filtration",
  "Installation",
  "Commercial",
  "AMC",
];

interface ServiceCatalogClientProps {
  showCategoryFilters?: boolean;
  defaultLocality?: string;
}

export function ServiceCatalogClient({
  showCategoryFilters = false,
  defaultLocality,
}: ServiceCatalogClientProps) {
  const { openBooking } = useBooking();
  const [sortBy, setSortBy] = useState<ServiceSortOption>("default");
  const [category, setCategory] = useState<"All" | ServiceCategory>("All");

  const sortedServices = useMemo(() => {
    const base: BookableService[] =
      category === "All"
        ? [...BOOKABLE_SERVICES]
        : BOOKABLE_SERVICES.filter((svc) => svc.category === category);

    switch (sortBy) {
      case "most_recent":
        base.sort((a, b) => a.recencyOrder - b.recencyOrder);
        break;
      case "price_asc":
        base.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case "price_desc":
        base.sort((a, b) => b.priceInr - a.priceInr);
        break;
      default:
        base.sort((a, b) => a.defaultOrder - b.defaultOrder);
        break;
    }

    return base;
  }, [category, sortBy]);

  const sortLabelMap: Record<ServiceSortOption, string> = {
    default: "Default",
    most_recent: "Most recent",
    price_asc: "Price (low to high)",
    price_desc: "Price (high to low)",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {showCategoryFilters ? (
          <div
            data-lenis-prevent-horizontal
            className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:overflow-visible gap-2 py-1.5 -mx-4 px-4 sm:mx-0 sm:px-0"
            role="group"
            aria-label="Filter services by category"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`inline-flex shrink-0 min-h-[44px] sm:min-h-[48px] items-center rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap ${BTN_PILL_CLASSES} ${
                    active
                      ? "border border-[#304B8E] bg-[#4688BD] text-white"
                      : "border border-[#DCDAC8] bg-white text-[#304B8E] hover:text-[#4688BD]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-[#1E293B]">
            Transparent upfront pricing across all Mumbai wards. Zero surprise
            visitation surcharges.
          </p>
        )}

        <div className="flex items-center gap-2.5 shrink-0">
          <label
            htmlFor="service-sort-select"
            className="text-xs font-semibold text-[#304B8E]"
          >
            Sort by:
          </label>
          <select
            id="service-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as ServiceSortOption)}
            className="min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2 text-base sm:text-sm font-semibold text-[#304B8E] focus:border-[#4688BD] focus:outline-none"
          >
            <option value="default">Default</option>
            <option value="most_recent">Most recent</option>
            <option value="price_asc">Price (low to high)</option>
            <option value="price_desc">Price (high to low)</option>
          </select>
        </div>
      </div>

      <p role="status" className="visually-hidden">
        Sorted by {sortLabelMap[sortBy]}, showing {sortedServices.length}{" "}
        services.
      </p>

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${GRID_LIFT_WRAPPER_CLASSES}`}>
        {sortedServices.map((svc) => {
          const waHref = buildServiceWhatsAppUrl({
            serviceTitle: `${svc.title} (${svc.priceDisplay})`,
            locality: defaultLocality,
          });

          return (
            <article
              key={svc.id}
              className={`sortable-card-item group flex flex-col justify-between rounded-xl border bg-white p-5 sm:p-6 ${CARD_LIFT_CLASSES}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#83D7EA]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#304B8E] transition-colors duration-300 group-hover:bg-[#83D7EA]/45 motion-reduce:transition-none">
                    {svc.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1E293B]">
                    <Clock className="h-3.5 w-3.5 text-[#4688BD]" aria-hidden="true" />
                    {svc.durationDisplay}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#304B8E] leading-snug transition-colors duration-300 group-hover:text-[#4688BD] motion-reduce:transition-none">
                  {svc.title}
                </h3>

                <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
                  {svc.shortDescription}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#DCDAC8]/70 pt-4">
                  {svc.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2 text-xs text-[#1E293B]"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-[#4688BD] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCDAC8]">
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <span className="text-2xl font-bold tabular-nums text-[#304B8E]">
                    {svc.priceDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4688BD]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {svc.warranty}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 overflow-visible">
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        serviceTitle: svc.title,
                        locality: defaultLocality,
                      })
                    }
                    className={`min-h-[46px] sm:min-h-[48px] rounded-xl bg-[#4688BD] px-3 py-2.5 text-sm font-semibold text-white whitespace-nowrap ${BTN_OCEAN_CLASSES}`}
                  >
                    Book Now
                  </button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`service_${svc.slug}`)}
                    className={`min-h-[46px] sm:min-h-[48px] gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2.5 text-sm font-semibold text-white whitespace-nowrap ${BTN_WHATSAPP_CLASSES}`}
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
