"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { QrCode, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import {
  BTN_OCEAN_CLASSES,
  BTN_OUTLINE_CLASSES,
  CARD_LIFT_CLASSES,
} from "@/lib/styles";
import { LotteryNumber } from "@/components/shared/LotteryNumber";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const [hoverSpinKey, setHoverSpinKey] = useState(0);

  return (
    <article
      onMouseEnter={() => setHoverSpinKey((k) => k + 1)}
      className={`sortable-card-item group flex flex-col justify-between rounded-xl border bg-white ${CARD_LIFT_CLASSES}`}
    >
      <div>
        <Link
          href={`/shop/${product.slug}`}
          className="relative block aspect-[4/3] w-full rounded-t-[11px] bg-[#F0EFE0]/45 border-b border-[#DCDAC8] overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {product.serializedQr ? (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-[#304B8E]">
              <QrCode className="h-3 w-3" aria-hidden="true" />
              Serialized QR
            </span>
          ) : null}
        </Link>

        <div className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4688BD]">
            {product.category}
          </p>
          <h3 className="mt-1.5 text-base font-bold text-[#304B8E] leading-snug">
            <Link
              href={`/shop/${product.slug}`}
              className="hover:text-[#4688BD] hover:underline underline-offset-4 transition-colors"
            >
              {product.shortName}
            </Link>
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#1E293B] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DCDAC8]/70">
          <span className="inline-flex items-center rounded-lg border border-transparent px-2 py-0.5 -ml-2 text-xl font-bold tabular-nums text-[#304B8E] transition-all duration-200 group-hover:border-[#83D7EA] group-hover:bg-[#83D7EA]/15">
            <LotteryNumber
              value={product.priceDisplay}
              replayKey={hoverSpinKey}
              replayOnHover
            />
          </span>
          <span className="text-[11px] font-semibold text-[#4688BD]">
            {product.warranty}
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2 overflow-visible">
          <button
            type="button"
            onClick={() => addItem(product, 1, false, true)}
            className={`min-h-[48px] gap-1.5 rounded-xl bg-[#4688BD] px-3 py-2.5 text-xs font-semibold text-white ${BTN_OCEAN_CLASSES}`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
          <Link
            href={`/shop/${product.slug}`}
            className={`min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3 py-2.5 text-xs font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
          >
            Specs &amp; Fit
          </Link>
        </div>
      </div>
    </article>
  );
}
