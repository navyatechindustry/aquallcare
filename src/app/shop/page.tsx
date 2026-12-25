import type { Metadata } from "next";
import { QrCode, ShieldCheck, Truck } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCTS } from "@/data/products";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const metadata: Metadata = {
  title:
    "Genuine RO Spare Parts & Filter Shop Mumbai | Serialized QR | Aqua All Care",
  description:
    "Buy factory-sealed 80 GPD RO membranes, 4-stage filter kits, pre-filter housings, 100 GPD booster pumps, SMPS adapters & digital TDS meters in Mumbai. Optional ₹299 doorstep fitting.",
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Genuine RO Spare Parts & Filters Storefront — Aqua All Care Mumbai",
    description:
      "Serialized QR-verified RO filters, membranes, booster pumps, and TDS meters with 1-click WhatsApp ordering and optional Mumbai installation.",
    url: `${BUSINESS.domain}/shop`,
  },
};

export default function ShopPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Genuine Parts Shop", path: "/shop" },
  ];

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Aqua All Care Genuine RO Spare Parts Store",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${BUSINESS.domain}/shop/${product.slug}`,
      name: product.name,
    })),
  };

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), itemListSchema]} />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              100% Serialized Anti-Counterfeit Stock
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#304B8E]">
              Genuine RO Spare Parts &amp; Filter Kits in Mumbai
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1E293B] leading-relaxed">
              Every cartridge, membrane, and electrical component ships in
              sealed packaging with transparent INR pricing. Add doorstep
              technician fitting across Mumbai for just ₹299 at checkout.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-[#DCDAC8] bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#304B8E]">
              <QrCode
                className="h-4 w-4 text-[#4688BD] shrink-0"
                aria-hidden="true"
              />
              <span>Scan serial QR label on delivery</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#DCDAC8] bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#304B8E]">
              <Truck
                className="h-4 w-4 text-[#4688BD] shrink-0"
                aria-hidden="true"
              />
              <span>Same-day Mumbai doorstep delivery</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#DCDAC8] bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#304B8E]">
              <ShieldCheck
                className="h-4 w-4 text-[#4688BD] shrink-0"
                aria-hidden="true"
              />
              <span>Optional +₹299 technician fitting &amp; TDS test</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ShopCatalogClient />
        </div>
      </section>
    </>
  );
}
