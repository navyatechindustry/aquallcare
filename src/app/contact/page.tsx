import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, PRIORITY_LOCALITIES } from "@/data/business";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildPersonSchema,
  buildReviewedWebPageSchema,
} from "@/lib/schema";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InlineBookingStrip } from "@/components/booking/InlineBookingStrip";
import { UrgentDispatchActions } from "@/components/contact/UrgentDispatchActions";
import { LiveDispatchBadge } from "@/components/shared/LiveDispatchBadge";
import { CARD_LIFT_CLASSES, GRID_LIFT_WRAPPER_CLASSES } from "@/lib/styles";

export const metadata: Metadata = {
  title:
    "Contact & Urgent 60-Min RO Technician Dispatch Mumbai | Aqua All Care",
  description:
    "Call +91 9967368098 or WhatsApp Aqua All Care Services for 60–90 min doorstep RO water purifier repair across Dadar, Parel, Sion, Bandra, Khar & all Mumbai wards.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Urgent Mumbai RO Dispatch & Contact — Aqua All Care Services",
    description:
      "Open all 7 days (09:00 AM – 07:00 PM). 60 min urgent dispatch in Central Mumbai, 90 min average across Mumbai.",
    url: `${BUSINESS.domain}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact & Dispatch", path: "/contact" },
  ];

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Aqua All Care Services Mumbai",
    url: `${BUSINESS.domain}/contact`,
  };

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(breadcrumbs),
          buildLocalBusinessSchema(),
          buildPersonSchema(),
          buildReviewedWebPageSchema({
            path: "/contact",
            name: "Contact & Urgent 60-Min RO Technician Dispatch Mumbai",
            description:
              "Direct phone and WhatsApp helpline (+91 9967368098) for 60–90 min doorstep RO repair in Mumbai.",
          }),
          contactPageSchema,
        ]}
      />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] pt-6 pb-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <LiveDispatchBadge />
              <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#304B8E]">
                Urgent Mumbai RO Technician Dispatch &amp; Helpline
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#1E293B] leading-relaxed">
                Leaking purifier, continuous drain waste, or sudden TDS jump?
                Reach our Mumbai field dispatch desk directly by phone,
                WhatsApp, email, or the quick WhatsApp slot builder below.
              </p>

              <UrgentDispatchActions source="contact_hero" />
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#DCDAC8] bg-white p-6 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#4688BD]">
                Direct Dispatch Desk
              </h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone
                    className="h-4 w-4 text-[#304B8E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#1E293B]">
                      Helpline Phone &amp; Emergency Dispatch
                    </p>
                    <a
                      href={`tel:${BUSINESS.phoneE164}`}
                      className="text-base font-bold text-[#304B8E] hover:text-[#4688BD]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle
                    className="h-4 w-4 text-[#16A34A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#1E293B]">
                      WhatsApp Technician Desk
                    </p>
                    <a
                      href={DEFAULT_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#16A34A] hover:underline"
                    >
                      Message {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="h-4 w-4 text-[#4688BD] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#1E293B]">Support &amp; Billing Email</p>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="font-semibold text-[#304B8E] hover:text-[#4688BD]"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="h-4 w-4 text-[#4688BD] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#1E293B]">Operating Hours</p>
                    <p className="font-semibold text-[#304B8E]">
                      {BUSINESS.hours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-[#DCDAC8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineBookingStrip
            heading="Book a 60–90 Min Technician Slot via WhatsApp"
            subheading="Fill your name, locality, and purifier issue to open a pre-filled WhatsApp dispatch message, or call +91 9967368098 directly."
          />
        </div>
      </section>

      <section className="py-14 bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#304B8E]">
            12 Priority Mumbai Dispatch Zones
          </h2>
          <p className="mt-2 text-sm text-[#1E293B] max-w-3xl">
            {BUSINESS.coverageNote}
          </p>
          <div className={`mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ${GRID_LIFT_WRAPPER_CLASSES}`}>
            {PRIORITY_LOCALITIES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 rounded-xl border bg-white p-3.5 sm:p-4 ${CARD_LIFT_CLASSES}`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <MapPin
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#4688BD] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base font-semibold text-[#304B8E] truncate">
                    {loc.name}
                  </span>
                </div>
                <span className="self-start sm:self-auto rounded-full bg-[#83D7EA]/25 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-[#304B8E] whitespace-nowrap">
                  {loc.eta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
