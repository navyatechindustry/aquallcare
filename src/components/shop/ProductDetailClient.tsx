"use client";

import { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  QrCode,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import type { Product } from "@/data/products";
import { LOCALITY_NAMES } from "@/data/business";
import { useCart } from "@/context/CartContext";
import { trackShopWhatsAppOrder } from "@/lib/analytics";
import { BTN_OCEAN_CLASSES, BTN_WHATSAPP_CLASSES } from "@/lib/styles";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { LotteryNumber } from "@/components/shared/LotteryNumber";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem, selectedLocality, setSelectedLocality } = useCart();
  const [includeInstall, setIncludeInstall] = useState<boolean>(
    product.installAddonPriceInr > 0
  );
  const [quantity, setQuantity] = useState(1);

  const installFee =
    includeInstall && product.installAddonPriceInr > 0
      ? product.installAddonPriceInr
      : 0;
  const totalInr = product.priceInr * quantity + installFee;

  const handleDirectWhatsApp = () => {
    trackShopWhatsAppOrder({
      totalInr,
      itemCount: quantity,
    });
    const url = buildProductWhatsAppUrl({
      productName:
        quantity > 1 ? `${product.name} × ${quantity}` : product.name,
      sku: product.sku,
      priceInr: product.priceInr * quantity,
      includeInstall: includeInstall && product.installAddonPriceInr > 0,
      installPriceInr: product.installAddonPriceInr,
      locality: selectedLocality,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]">
          <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
          100% Serialized Anti-Counterfeit Guarantee
        </span>
        <span className="rounded-full border border-[#DCDAC8] bg-[#F0EFE0] px-3 py-1 text-xs font-semibold text-[#304B8E]">
          SKU: {product.sku}
        </span>
      </div>

      <div>
        <div className="flex items-baseline gap-3">
          <span className="inline-flex items-center rounded-lg border border-transparent px-2.5 py-0.5 -ml-2.5 text-3xl font-bold tabular-nums text-[#304B8E] transition-colors duration-200 hover:border-[#83D7EA] hover:bg-[#83D7EA]/15">
            <LotteryNumber
              value={`₹${totalInr.toLocaleString("en-IN")}`}
              immediate
              replayOnHover
            />
          </span>
          <span className="text-xs font-semibold text-[#4688BD]">
            {product.warranty}
          </span>
        </div>
        {quantity > 1 || installFee > 0 ? (
          <p className="mt-1 text-xs font-medium text-[#4688BD]">
            Configured total ({quantity} × {product.priceDisplay}
            {installFee > 0 ? ` + ₹${installFee} fitting` : ""})
          </p>
        ) : null}
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#1E293B]">
          {product.fullDescription}
        </p>
      </div>

      {product.installAddonPriceInr > 0 ? (
        <label className="flex items-start gap-3 rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/60 p-4 cursor-pointer">
          <input
            type="checkbox"
            checked={includeInstall}
            onChange={(e) => setIncludeInstall(e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#4688BD]"
          />
          <div>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#304B8E]">
              <Wrench
                className="h-4 w-4 text-[#4688BD]"
                aria-hidden="true"
              />
              Include Technician Installation in Mumbai (+₹
              {product.installAddonPriceInr})
            </span>
            <span className="mt-0.5 block text-xs text-[#1E293B]">
              60–90 min technician visit, leak check, carbon flush, and digital
              TDS re-test.
            </span>
          </div>
        </label>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-[#83D7EA] bg-[#83D7EA]/20 p-3.5 text-xs font-semibold text-[#304B8E]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4688BD]" aria-hidden="true" />
          <span>
            Doorstep Mumbai technician setup &amp; activation included at zero
            additional charge.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="pdp-qty"
            className="block text-xs font-semibold text-[#304B8E] mb-1"
          >
            Quantity
          </label>
          <select
            id="pdp-qty"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2.5 text-base sm:text-sm font-medium text-[#1E293B] focus:border-[#4688BD] focus:outline-none"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Unit" : "Units"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="pdp-locality"
            className="block text-xs font-semibold text-[#304B8E] mb-1"
          >
            Mumbai Delivery Locality
          </label>
          <select
            id="pdp-locality"
            value={selectedLocality}
            onChange={(e) => setSelectedLocality(e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2.5 text-base sm:text-sm font-medium text-[#1E293B] focus:border-[#4688BD] focus:outline-none"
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

      <div className="flex flex-col sm:flex-row gap-3 overflow-visible py-1">
        <button
          type="button"
          onClick={() => addItem(product, quantity, includeInstall, true)}
          className={`flex-1 min-h-[48px] gap-2 rounded-xl bg-[#4688BD] px-5 py-3 text-sm font-semibold text-white ${BTN_OCEAN_CLASSES}`}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <span>Add to Cart •</span>
            <LotteryNumber
              value={`₹${totalInr.toLocaleString("en-IN")}`}
              immediate
            />
          </span>
        </button>

        <button
          type="button"
          onClick={handleDirectWhatsApp}
          className={`flex-1 min-h-[48px] gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Order Directly on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
