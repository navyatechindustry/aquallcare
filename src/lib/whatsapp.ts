import { BUSINESS } from "@/data/business";
import type { CartItem } from "@/context/CartContext";

const WA_BASE = `https://wa.me/${BUSINESS.whatsappDigits}`;

export const DEFAULT_WHATSAPP_URL = `${WA_BASE}?text=${encodeURIComponent(
  "Hi Aqua All Care Services, I need RO service in Mumbai."
)}`;

export function buildLocalityWhatsAppUrl(localityName: string): string {
  return `${WA_BASE}?text=${encodeURIComponent(
    `Hi Aqua All Care Services, I need RO service in ${localityName}.`
  )}`;
}

export function buildServiceWhatsAppUrl(params: {
  customerName?: string;
  locality?: string;
  brandOrIssue?: string;
  serviceTitle?: string;
}): string {
  const lines = [
    "Hi Aqua All Care Services, I would like to book an RO technician slot:",
    params.serviceTitle ? `Service: ${params.serviceTitle}` : null,
    params.locality ? `Locality: ${params.locality}, Mumbai` : null,
    params.brandOrIssue ? `Purifier / Issue: ${params.brandOrIssue}` : null,
    params.customerName ? `Name: ${params.customerName}` : null,
  ].filter(Boolean);

  return `${WA_BASE}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildProductWhatsAppUrl(params: {
  productName: string;
  sku: string;
  priceInr: number;
  includeInstall: boolean;
  installPriceInr: number;
  locality?: string;
}): string {
  const installCharge = params.includeInstall ? params.installPriceInr : 0;
  const total = params.priceInr + installCharge;
  const lines = [
    "Hi Aqua All Care Services, I want to order a genuine RO spare part:",
    `Item: ${params.productName} (${params.sku})`,
    `Part Price: ₹${params.priceInr.toLocaleString("en-IN")}`,
    params.includeInstall && installCharge > 0
      ? `Mumbai Technician Installation: +₹${installCharge}`
      : "Installation: Self / Part Delivery Only",
    params.locality ? `Mumbai Locality: ${params.locality}` : null,
    `Total Payable: ₹${total.toLocaleString("en-IN")}`,
  ].filter(Boolean);

  return `${WA_BASE}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildCartWhatsAppUrl(params: {
  items: CartItem[];
  subtotalInr: number;
  installationFeeInr: number;
  totalInr: number;
  locality: string;
}): string {
  const itemLines = params.items.map(
    (entry, idx) =>
      `${idx + 1}. ${entry.product.shortName} × ${entry.quantity} — ₹${(
        entry.product.priceInr * entry.quantity
      ).toLocaleString("en-IN")}`
  );

  const lines = [
    "Hi Aqua All Care Services, I want to confirm my RO Spare Parts order:",
    "",
    ...itemLines,
    "",
    `Items Subtotal: ₹${params.subtotalInr.toLocaleString("en-IN")}`,
    params.installationFeeInr > 0
      ? `Doorstep Technician Installation (Mumbai): +₹${params.installationFeeInr}`
      : "Doorstep Installation: Not requested (Parts Delivery)",
    `Total Amount: ₹${params.totalInr.toLocaleString("en-IN")}`,
    `Locality: ${params.locality || "Mumbai"}`,
  ];

  return `${WA_BASE}?text=${encodeURIComponent(lines.join("\n"))}`;
}


export function buildFaultWhatsAppUrl(params: {
  symptom: string;
  estimateRange: string;
  repairTime: string;
  locality?: string;
}): string {
  const lines = [
    "Hi Aqua All Care Services, I checked the RO Fault Estimator and need technician assistance in Mumbai.",
    `Selected Issue: ${params.symptom}`,
    `Estimated Cost: ${params.estimateRange} (Typical Fix Time: ${params.repairTime})`,
    params.locality ? `Mumbai Locality: ${params.locality}` : null,
    "Please share the earliest 60–90 min slot.",
  ].filter(Boolean);
  return `${WA_BASE}?text=${encodeURIComponent(lines.join("\n"))}`;
}
