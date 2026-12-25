"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import {
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import { BUSINESS, LOCALITY_NAMES } from "@/data/business";
import { useCart } from "@/context/CartContext";
import { trackCallClick, trackShopWhatsAppOrder } from "@/lib/analytics";
import {
  BTN_ICON_CLASSES,
  BTN_NAVY_CLASSES,
  BTN_OCEAN_CLASSES,
  BTN_WHATSAPP_CLASSES,
} from "@/lib/styles";
import { buildCartWhatsAppUrl } from "@/lib/whatsapp";
import { LotteryNumber } from "@/components/shared/LotteryNumber";

export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotalInr,
    includeInstallation,
    installationFeeInr,
    totalInr,
    selectedLocality,
    isDrawerOpen,
    updateQuantity,
    removeItem,
    setIncludeInstallation,
    setSelectedLocality,
    closeDrawer,
  } = useCart();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDrawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [isDrawerOpen]);

  // Safari light-dismiss fallback when closedby="any" is unsupported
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
    closeDrawer();
  };

  const hasInstallableProduct = items.some(
    (entry) => entry.product.installAddonPriceInr > 0
  );

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    trackShopWhatsAppOrder({
      totalInr,
      itemCount: totalCount,
    });
    const url = buildCartWhatsAppUrl({
      items,
      subtotalInr,
      installationFeeInr,
      totalInr,
      locality: selectedLocality,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="clinical-drawer ml-auto mr-0 my-0 h-dvh max-h-dvh w-full max-w-md border-l border-[#DCDAC8] bg-white p-0 text-[#1E293B] shadow-2xl"
      data-lenis-prevent
    >
      <div className="flex h-full flex-col" data-lenis-prevent>
        <div className="flex items-center justify-between gap-3 border-b border-[#DCDAC8] bg-[#F0EFE0] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="h-5 w-5 text-[#4688BD]"
              aria-hidden="true"
            />
            <div>
              <h1 id={titleId} className="text-base font-bold text-[#304B8E]">
                Genuine Spare Parts Cart
              </h1>
              <p className="text-xs text-[#1E293B]">
                {totalCount} {totalCount === 1 ? "item" : "items"} • Serialized
                QR Stock
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close shopping cart"
            className={`inline-flex h-12 w-12 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#DCDAC8] bg-white text-[#304B8E] hover:border-[#4688BD] ${BTN_ICON_CLASSES}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCDAC8] bg-[#F0EFE0] text-[#304B8E]">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base font-semibold text-[#304B8E]">
                Your spare parts cart is empty
              </p>
              <p className="mt-1.5 text-sm text-[#1E293B] max-w-xs">
                Browse factory-sealed 80 GPD membranes, 4-stage filter kits,
                pumps, and TDS meters.
              </p>
              <Link
                href="/shop"
                onClick={() => dialogRef.current?.close()}
                className={`mt-5 min-h-[48px] rounded-xl bg-[#4688BD] px-5 py-2.5 text-sm font-semibold text-white ${BTN_OCEAN_CLASSES}`}
              >
                Explore Spare Parts Shop
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((entry) => (
                <div
                  key={entry.product.id}
                  className="flex gap-3.5 rounded-xl border border-[#DCDAC8] bg-white p-3"
                >
                  <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-lg border border-[#DCDAC8] bg-[#F0EFE0]/45">
                    <Image
                      src={entry.product.image}
                      alt={entry.product.imageAlt}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/shop/${entry.product.slug}`}
                      onClick={() => dialogRef.current?.close()}
                      className="text-sm font-semibold text-[#304B8E] hover:text-[#4688BD] line-clamp-2"
                    >
                      {entry.product.shortName}
                    </Link>
                    <p className="mt-0.5 text-xs font-bold tabular-nums text-[#304B8E]">
                      <LotteryNumber
                        value={`₹${(
                          entry.product.priceInr * entry.quantity
                        ).toLocaleString("en-IN")}`}
                        immediate
                      />
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2 overflow-visible">
                      <div className="inline-flex items-center rounded-lg border border-[#DCDAC8] bg-[#F0EFE0]/50 overflow-visible">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${entry.product.shortName}`}
                          onClick={() =>
                            updateQuantity(entry.product.id, entry.quantity - 1)
                          }
                          className={`inline-flex h-12 w-11 items-center justify-center rounded-l-lg text-[#304B8E] hover:text-[#4688BD] ${BTN_ICON_CLASSES}`}
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2 text-xs font-bold tabular-nums text-[#304B8E]">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${entry.product.shortName}`}
                          onClick={() =>
                            updateQuantity(entry.product.id, entry.quantity + 1)
                          }
                          className={`inline-flex h-12 w-11 items-center justify-center rounded-r-lg text-[#304B8E] hover:text-[#4688BD] ${BTN_ICON_CLASSES}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${entry.product.shortName}`}
                        onClick={() => removeItem(entry.product.id)}
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-lg text-[#1E293B]/60 hover:text-red-600 ${BTN_ICON_CLASSES}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {hasInstallableProduct ? (
                <label className="flex items-start gap-3 rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/60 p-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeInstallation}
                    onChange={(e) => setIncludeInstallation(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#DCDAC8] accent-[#4688BD]"
                  />
                  <div className="text-xs">
                    <span className="flex items-center gap-1.5 font-semibold text-[#304B8E]">
                      <Wrench
                        className="h-3.5 w-3.5 text-[#4688BD]"
                        aria-hidden="true"
                      />
                      Add Doorstep Technician Installation (+₹299)
                    </span>
                    <span className="mt-0.5 block text-[#1E293B]">
                      Includes Mumbai fitting, carbon flush &amp; digital TDS
                      re-test.
                    </span>
                  </div>
                </label>
              ) : null}

              <div>
                <label
                  htmlFor="drawer-locality"
                  className="block text-xs font-semibold text-[#304B8E] mb-1"
                >
                  Mumbai Delivery Locality
                </label>
                <select
                  id="drawer-locality"
                  value={selectedLocality}
                  onChange={(e) => setSelectedLocality(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3 py-2 text-base sm:text-sm text-[#1E293B] focus:border-[#4688BD] focus:outline-none"
                >
                  {LOCALITY_NAMES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                  <option value="Other Mumbai Location">
                    Other Mumbai Location
                  </option>
                </select>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 ? (
          <div className="shrink-0 border-t border-[#DCDAC8] bg-[#F0EFE0] px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-3 overflow-visible">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#1E293B]">
                <span>Parts Subtotal</span>
                <span className="tabular-nums font-semibold text-[#304B8E]">
                  <LotteryNumber
                    value={`₹${subtotalInr.toLocaleString("en-IN")}`}
                    immediate
                    replayOnHover
                  />
                </span>
              </div>
              {installationFeeInr > 0 ? (
                <div className="flex justify-between text-[#1E293B]">
                  <span>Doorstep Installation (Mumbai)</span>
                  <span className="tabular-nums font-semibold text-[#304B8E]">
                    <LotteryNumber
                      value={`+₹${installationFeeInr}`}
                      immediate
                      replayOnHover
                    />
                  </span>
                </div>
              ) : null}
              <div className="flex justify-between pt-1.5 border-t border-[#DCDAC8] text-sm font-bold text-[#304B8E]">
                <span>Estimated Total</span>
                <span className="tabular-nums">
                  <LotteryNumber
                    value={`₹${totalInr.toLocaleString("en-IN")}`}
                    immediate
                    replayOnHover
                  />
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppCheckout}
              className={`min-h-[48px] w-full gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white ${BTN_WHATSAPP_CLASSES}`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order via WhatsApp</span>
            </button>

            <a
              href={`tel:${BUSINESS.phoneE164}`}
              onClick={() => trackCallClick("cart_drawer")}
              className={`min-h-[48px] w-full gap-2 rounded-xl bg-[#304B8E] px-4 py-3 text-sm font-semibold text-white ${BTN_NAVY_CLASSES}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call to Order ({BUSINESS.phoneDisplay})</span>
            </a>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
