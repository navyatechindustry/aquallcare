import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";
import { PRODUCTS } from "@/data/products";
import { ALL_LOCATIONS } from "@/data/locations";
import { BRAND_PROFILES } from "@/data/brands";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS.domain.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/standards`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/areas`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/brands`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const locationRoutes: MetadataRoute.Sitemap = ALL_LOCATIONS.map((loc) => ({
    url: `${baseUrl}/${loc.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((prod) => ({
    url: `${baseUrl}/shop/${prod.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const brandRoutes: MetadataRoute.Sitemap = BRAND_PROFILES.map((brand) => ({
    url: `${baseUrl}/brands/${brand.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...locationRoutes,
    ...productRoutes,
    ...brandRoutes,
  ];
}
