"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { LuCheck } from "react-icons/lu";
import {
  productsData,
  type CatalogProduct,
} from "@/data/catalog";
import {
  starterSingleAssetProduct,
  allAccessPass30DayProduct,
  allInOneLifetimeBundleProduct,
} from "@/data/products";
import CheckoutModal from "@/components/CheckoutModal";

const FILTER_TABS = [
  { id: "all", label: "All Items" },
  { id: "pdf", label: "Guides & Codekits" },
  { id: "prompts", label: "Prompt Packs" },
  { id: "tools", label: "Tools Suite" },
  { id: "bundle", label: "Access Passes" },
] as const;

const PASS_CARDS = [
  {
    product: starterSingleAssetProduct,
    label: "Single Asset Pass",
    price: "$29",
    regular: "$59",
    tag: "Save 50%",
    featured: false,
    cta: "Choose Single Asset",
  },
  {
    product: allAccessPass30DayProduct,
    label: "30-Day Prepaid Pass",
    price: "$29",
    regular: "$59",
    tag: "Non-Recurring",
    featured: true,
    cta: "Get 30-Day Pass",
  },
  {
    product: allInOneLifetimeBundleProduct,
    label: "All-in-One Lifetime Bundle",
    price: "$69",
    regular: "$149",
    tag: "Lifetime Access",
    featured: false,
    cta: "Get Lifetime Bundle",
  },
];

function CheckIcon() {
  return (
    <LuCheck
      className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
      aria-hidden="true"
    />
  );
}

interface ProductCatalogProps {
  items?: CatalogProduct[];
}

export default function ProductCatalog({ items }: ProductCatalogProps) {
  const catalogSource = items ?? productsData;
  const [activeTab, setActiveTab] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalogSource.filter((product) => {
      const matchesTab = activeTab === "all" || product.category === activeTab;
      const matchesQuery =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        (product.categoryLabel || "").toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [catalogSource, activeTab, search]);

  return (
    <>
      <div className="space-y-16">
        {/* Filter & Search Controls */}
        <section className="space-y-6" aria-label="Catalog filters">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-xl bg-[#18181B] border border-[#27272A] w-fit max-w-full">
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#10B981] ${
                      isActive
                        ? "bg-[#10B981] text-[#09090B] font-semibold"
                        : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="guides-search" className="sr-only">
                Search guides and kits
              </label>
              <input
                id="guides-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search kits, manuals, or stacks"
                className="w-full rounded-xl bg-[#18181B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-4 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/60 outline-none transition-colors"
              />
            </div>
          </div>

          <div className="text-xs font-mono text-[#A1A1AA] tabular-nums">
            Showing{" "}
            <span className="text-[#FAFAFA] font-medium">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="text-[#FAFAFA] font-medium">
              {catalogSource.length}
            </span>{" "}
            published engineering packages
          </div>

          {/* Filtered Catalog Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="rounded-2xl border border-[#27272A] hover:border-[#10B981]/50 bg-[#18181B] p-6 flex flex-col justify-between gap-6 transition-colors duration-150"
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-3 font-mono">
                      <span className="text-xs text-[#A1A1AA] bg-[#09090B] border border-[#27272A] px-2.5 py-1 rounded-lg">
                        {product.categoryLabel || product.category}
                      </span>
                      <div className="flex items-baseline gap-2 tabular-nums shrink-0">
                        <span className="text-lg font-semibold text-[#FAFAFA]">
                          ${product.price}
                        </span>
                        <span className="text-xs text-[#F59E0B] line-through">
                          ${product.originalPrice}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA] leading-snug">
                        {product.title}
                      </h2>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#27272A] space-y-1.5 font-mono text-xs text-[#A1A1AA]">
                      <div className="flex items-center justify-between gap-2">
                        <span>Format</span>
                        <span className="text-[#FAFAFA] text-right truncate">
                          {product.specs.format}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span>Version</span>
                        <span className="text-[#FAFAFA]">{product.specs.version}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-xs font-semibold text-center transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                    >
                      Buy Now (${product.price})
                    </button>
                    <Link
                      href={`/products/${product.slug}`}
                      className="px-4 py-2.5 rounded-xl bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-10 text-center space-y-3">
              <p className="text-sm font-medium text-[#FAFAFA]">
                No guides or packages match your search
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("all");
                  setSearch("");
                }}
                className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#09090B] text-xs font-semibold transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Passes & Bundle Comparison */}
        <section
          aria-labelledby="passes-heading"
          className="pt-12 border-t border-[#27272A] space-y-8"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs text-[#10B981]">
              Access Passes &amp; Bundles
            </p>
            <h2
              id="passes-heading"
              className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA]"
            >
              One-Time Prepaid &amp; Lifetime Options
            </h2>
            <p className="text-sm text-[#A1A1AA]">
              Every pass is a single non-recurring payment with instant download delivery and commercial licensing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PASS_CARDS.map((card) => (
              <article
                key={card.product.slug}
                className={`rounded-2xl bg-[#18181B] p-6 flex flex-col justify-between gap-6 border transition-colors duration-150 ${
                  card.featured
                    ? "border-[#10B981]/60"
                    : "border-[#27272A] hover:border-[#10B981]/40"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[#FAFAFA] font-medium">
                      {card.label}
                    </span>
                    <span className="text-[#F59E0B]">{card.tag}</span>
                  </div>

                  <div className="flex items-baseline gap-2 font-mono tabular-nums">
                    <span className="text-3xl font-semibold text-[#FAFAFA]">
                      {card.price}
                    </span>
                    <span className="text-xs text-[#F59E0B] line-through">
                      Regular {card.regular}
                    </span>
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {card.product.description}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-[#27272A] text-sm text-[#A1A1AA]">
                    {(card.product.features || []).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckIcon />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(card.product)}
                  className={`w-full py-3 rounded-xl text-xs font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    card.featured
                      ? "bg-[#10B981] hover:bg-[#34D399] text-[#09090B]"
                      : "bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-[#FAFAFA]"
                  }`}
                >
                  {card.cta} &rarr;
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>

      {selectedProduct && (
        <CheckoutModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
