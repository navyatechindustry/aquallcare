"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { useCart } from "@/context/CartContext";

const DesktopQuickReach = dynamic(
  () =>
    import("@/components/layout/DesktopQuickReach").then(
      (mod) => mod.DesktopQuickReach
    ),
  { ssr: false }
);

const BookingDialog = dynamic(
  () =>
    import("@/components/booking/BookingDialog").then(
      (mod) => mod.BookingDialog
    ),
  { ssr: false }
);

const CartDrawer = dynamic(
  () => import("@/components/shop/CartDrawer").then((mod) => mod.CartDrawer),
  { ssr: false }
);

export function DeferredOverlays() {
  const { hasOpenedDrawer } = useCart();
  const { hasOpenedEver } = useBooking();
  const [enableDesktopWidget, setEnableDesktopWidget] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const clearScheduled = () => {
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
        idleId = null;
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
        timeoutId = null;
      }
    };

    const scheduleDesktopEnable = () => {
      if (!mediaQuery.matches) {
        setEnableDesktopWidget(false);
        return;
      }

      clearScheduled();
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(
          () => {
            idleId = null;
            setEnableDesktopWidget(true);
          },
          { timeout: 1500 }
        );
      } else {
        timeoutId = window.setTimeout(() => {
          timeoutId = null;
          setEnableDesktopWidget(true);
        }, 250);
      }
    };

    scheduleDesktopEnable();
    mediaQuery.addEventListener("change", scheduleDesktopEnable);

    return () => {
      clearScheduled();
      mediaQuery.removeEventListener("change", scheduleDesktopEnable);
    };
  }, []);

  return (
    <>
      {enableDesktopWidget ? <DesktopQuickReach /> : null}
      {hasOpenedEver ? <BookingDialog /> : null}
      {hasOpenedDrawer ? <CartDrawer /> : null}
    </>
  );
}
