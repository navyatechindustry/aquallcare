declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackCallClick(source: string): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "CallButtonClick", {
      event_category: "conversion",
      event_label: source,
    });
    window.fbq?.("trackCustom", "CallButtonClick", { source });
  } catch {
    // Analytics errors must never block tel: navigation
  }
}

export function trackWhatsAppClick(source: string): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "WhatsAppClick", {
      event_category: "conversion",
      event_label: source,
    });
    window.fbq?.("trackCustom", "WhatsAppClick", { source });
  } catch {
    // Ignore tracking failure
  }
}

export function trackServiceBookingSubmit(params: {
  service: string;
  locality: string;
}): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "ServiceBookingSubmit", {
      event_category: "conversion",
      service: params.service,
      locality: params.locality,
      channel: "whatsapp",
    });
    window.fbq?.("trackCustom", "ServiceBookingSubmit", {
      service: params.service,
      locality: params.locality,
      channel: "whatsapp",
    });
  } catch {
    // Ignore tracking failure
  }
}

export function trackShopWhatsAppOrder(params: {
  totalInr: number;
  itemCount: number;
}): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "ShopWhatsAppOrder", {
      event_category: "ecommerce",
      value: params.totalInr,
      currency: "INR",
      items_count: params.itemCount,
      channel: "whatsapp",
    });
    window.fbq?.("trackCustom", "ShopWhatsAppOrder", {
      value: params.totalInr,
      currency: "INR",
      itemCount: params.itemCount,
      channel: "whatsapp",
    });
  } catch {
    // Ignore tracking failure
  }
}
