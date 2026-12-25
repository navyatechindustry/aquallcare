import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUSINESS } from "@/data/business";
import { ALL_LOCATIONS, getLocationBySlug } from "@/data/locations";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildPersonSchema,
  buildReviewedWebPageSchema,
  buildSingleServiceSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { LocationPageTemplate } from "@/components/locations/LocationPageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({
    locationSlug: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}): Promise<Metadata> {
  const { locationSlug } = await params;
  const location = getLocationBySlug(locationSlug);
  if (!location) return {};

  return {
    title: location.seoTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `/${location.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS.name,
      title: location.seoTitle,
      description: location.metaDescription,
      url: `${BUSINESS.domain}/${location.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: location.seoTitle,
      description: location.metaDescription,
    },
  };
}

export default async function LocalityPage({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}) {
  const { locationSlug } = await params;
  const location = getLocationBySlug(locationSlug);
  if (!location) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Mumbai Areas", path: "/areas" },
    { name: `RO Repair in ${location.name}`, path: `/${location.slug}` },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildLocalBusinessSchema([location.name, ...location.subZones]),
    buildPersonSchema(),
    buildReviewedWebPageSchema({
      path: `/${location.slug}`,
      name: location.seoTitle,
      description: location.metaDescription,
    }),
    buildSingleServiceSchema({
      name: `RO Water Purifier Repair & Filter Service in ${location.name}`,
      description: location.heroIntro,
      priceInr: 299,
      urlPath: `/${location.slug}`,
      areaServed: [location.name, ...location.subZones],
    }),
    buildFaqSchema(location.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <LocationPageTemplate location={location} />
    </>
  );
}
