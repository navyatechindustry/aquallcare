import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/data/business";
import { CartProvider } from "@/context/CartContext";
import { BookingProvider } from "@/context/BookingContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { DesktopQuickReach } from "@/components/layout/DesktopQuickReach";
import { BookingDialog } from "@/components/booking/BookingDialog";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#304B8E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  title: {
    default:
      "Aqua All Care Services | Certified RO Water Purifier Repair & Service in Mumbai",
    template: "%s",
  },
  description:
    "Independent multi-brand RO water purifier repair, ₹299 doorstep checkup, digital TDS testing, and serialized QR spare parts in Mumbai. 60–90 min technician dispatch.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.name,
    url: BUSINESS.domain,
    title:
      "Aqua All Care Services | Certified RO Repair & Genuine Spare Parts in Mumbai",
    description:
      "60–90 min doorstep RO service across Dadar, Parel, Sion, Bandra, Khar, Matunga & all Mumbai wards. Calibrated TDS check & QR-verified filters.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Aqua All Care Services | Certified RO Repair & Genuine Parts Mumbai",
    description:
      "60–90 min doorstep RO technician dispatch across Mumbai. Call +91 9967368098.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F0EFE0] text-[#1E293B] overflow-x-clip">
        <CartProvider>
          <BookingProvider>
            <SmoothScrollProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#304B8E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
              >
                Skip to main content
              </a>
              <Header />
              <main id="main-content" tabIndex={-1} className="flex-1 overflow-x-clip focus:outline-none">
                {children}
              </main>
              <Footer />
              <MobileStickyBar />
              <DesktopQuickReach />
              <BookingDialog />
              <CartDrawer />
            </SmoothScrollProvider>
          </BookingProvider>
        </CartProvider>
        <TrackingScripts />
      </body>
    </html>
  );
}
