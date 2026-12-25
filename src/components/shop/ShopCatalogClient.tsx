"use client";

import { useMemo, useState } from "react";
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from "@/data/products";
import { BTN_PILL_CLASSES, GRID_LIFT_WRAPPER_CLASSES } from "@/lib/styles";
import { ProductCard } from "./ProductCard";

type SortMode = "featured" | "price_asc" | "price_desc";

export function ShopCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Products" | ProductCategory
  >("All Products");
  const [sortBy, setSortBy] = useState<SortMode>("featured");

  const filteredAndSorted = useMemo(() => {
    const base =
      selectedCategory === "All Products"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === selectedCategory);

    if (sortBy === "price_asc") {
      base.sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortBy === "price_desc") {
      base.sort((a, b) => b.priceInr - a.priceInr);
    } else {
      base.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return base;
  }, [selectedCategory, sortBy]);

  const sortLabel =
    sortBy === "price_asc"
      ? "Price: Low to High"
      : sortBy === "price_desc"
      ? "Price: High to Low"
      : "Featured";

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          data-lenis-prevent-horizontal
          className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:overflow-visible gap-2 py-1.5 -mx-4 px-4 sm:mx-0 sm:px-0"
          role="group"
          aria-label="Filter spare parts by category"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex shrink-0 min-h-[44px] sm:min-h-[48px] items-center rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap ${BTN_PILL_CLASSES} ${
                  active
                    ? "border border-[#304B8E] bg-[#4688BD] text-white"
                    : "border border-[#DCDAC8] bg-white text-[#304B8E] hover:text-[#4688BD]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <label
            htmlFor="shop-sort-select"
            className="text-xs font-semibold text-[#304B8E]"
          >
            Sort by:
          </label>
          <select
            id="shop-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            className="min-h-[48px] rounded-xl border border-[#DCDAC8] bg-white px-3.5 py-2 text-base sm:text-xs font-semibold text-[#304B8E] focus:border-[#4688BD] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <p role="status" className="visually-hidden">
        Showing {filteredAndSorted.length} products in {selectedCategory}, sorted
        by {sortLabel}.
      </p>

      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${GRID_LIFT_WRAPPER_CLASSES}`}>
        {filteredAndSorted.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
