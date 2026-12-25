import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, CheckCircle2, ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { getProductBySlug, PRODUCTS } from "@/data/products";
import { buildBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  BTN_OUTLINE_CLASSES,
  GRID_LIFT_WRAPPER_CLASSES,
} from "@/lib/styles";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const title = `${product.shortName} (${product.priceDisplay}) | Aqua All Care Shop Mumbai`;
  const description = `${product.shortDescription} Compatible with ${product.compatibility
    .slice(0, 2)
    .join(", ")}. Order online or via WhatsApp with optional ₹299 Mumbai technician fitting.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/shop/${product.slug}`,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${BUSINESS.domain}/shop/${product.slug}`,
      images: [
        {
          url: `${BUSINESS.domain}${product.image}`,
          width: 1024,
          height: 1024,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: product.shortName, path: `/shop/${product.slug}` },
  ];

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[buildBreadcrumbSchema(breadcrumbs), buildProductSchema(product)]}
      />

      <section className="border-b border-[#DCDAC8] bg-[#F0EFE0] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mb-6 overflow-visible">
            <Link
              href="/shop"
              className={`min-h-[44px] gap-1.5 rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2 text-xs font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#4688BD]" aria-hidden="true" />
              Back to all spare parts
            </Link>
          </div>

          <div className="rounded-xl border border-[#DCDAC8] bg-white p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/45">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4688BD]">
                    {product.category}
                  </p>
                  <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#304B8E]">
                    {product.name}
                  </h1>
                </div>

                <ProductDetailClient product={product} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#DCDAC8]">
                  <div>
                    <h2 className="text-sm font-bold text-[#304B8E] uppercase tracking-wider">
                      Key Advantages
                    </h2>
                    <ul className="mt-3 space-y-2 text-sm text-[#1E293B]">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="h-4 w-4 text-[#4688BD] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-sm font-bold text-[#304B8E] uppercase tracking-wider">
                      Purifier Compatibility
                    </h2>
                    <ul className="mt-3 space-y-2 text-sm text-[#1E293B]">
                      {product.compatibility.map((brand) => (
                        <li key={brand} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-4 w-4 text-[#4688BD] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{brand}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/50 overflow-hidden">
                  <div className="border-b border-[#DCDAC8] px-5 py-3">
                    <h2 className="text-sm font-bold text-[#304B8E]">
                      Technical Specifications
                    </h2>
                  </div>
                  <dl className="divide-y divide-[#DCDAC8] bg-white text-sm">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3"
                      >
                        <dt className="font-medium text-[#1E293B]">
                          {spec.label}
                        </dt>
                        <dd className="sm:col-span-2 font-semibold text-[#304B8E]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F0EFE0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#304B8E]">
              Frequently Paired Genuine Parts
            </h2>
            <Link
              href="/shop"
              className={`min-h-[48px] gap-1.5 rounded-xl border border-[#DCDAC8] bg-white px-4 py-2 text-sm font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES}`}
            >
              View all parts →
            </Link>
          </div>
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${GRID_LIFT_WRAPPER_CLASSES}`}>
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
