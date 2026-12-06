import type { Metadata } from "next";
import Link from "next/link";
import { getPrompts } from "@/lib/prompts";
import {
  catalogItemToCatalogProduct,
  getPublishedCatalogItems,
} from "@/lib/catalog-items";
import PromptLibraryClient from "@/components/prompts/PromptLibraryClient";
import BuyProductButton from "@/components/BuyProductButton";
import PromptSnippetBox from "@/components/PromptSnippetBox";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Explore AI Prompts — Curated Prompt Engineering Library",
  description:
    "Discover ready-to-use AI prompts for development, business, marketing, image generation, writing, and productivity.",
  alternates: {
    canonical: "https://devassets.online/prompts",
  },
  openGraph: {
    title: "Explore AI Prompts | DevAssets",
    description:
      "Discover ready-to-use AI prompts for development, business, marketing, image generation, writing, and productivity.",
    url: "https://devassets.online/prompts",
    type: "website",
  },
};

export default async function PromptsPage() {
  const [initialData, publishedPromptPacks] = await Promise.all([
    getPrompts({ page: 1, limit: 12 }),
    getPublishedCatalogItems("prompt"),
  ]);

  return (
    <div className="min-h-screen bg-[#09090B] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Page Header */}
        <header className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="text-[#10B981]">03 / AI Prompt Library</span>
            <span className="text-[#27272A]">&bull;</span>
            <span className="text-[#A1A1AA] tabular-nums">
              {initialData.total} published blueprints &bull;{" "}
              {publishedPromptPacks.length} prompt packs
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#FAFAFA] leading-tight">
            Explore AI Prompts
          </h1>

          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl text-pretty">
            Discover ready-to-use AI prompts for development, business, marketing, image generation, writing, and productivity.
          </p>
        </header>

        {/* Published Prompt Engineering Packs (Managed via Admin Dashboard) */}
        {publishedPromptPacks.length > 0 && (
          <section
            aria-labelledby="prompt-packs-heading"
            className="space-y-6 pb-10 border-b border-[#27272A]"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#10B981]">
                Curated Engineering Packs
              </p>
              <h2
                id="prompt-packs-heading"
                className="text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]"
              >
                Complete Prompt Packs (JSON / Markdown / PDF)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {publishedPromptPacks.map((pack) => {
                const product = catalogItemToCatalogProduct(pack);
                return (
                  <article
                    key={pack.id}
                    className="rounded-2xl border border-[#27272A] hover:border-[#10B981]/50 bg-[#18181B] p-6 flex flex-col justify-between gap-5 transition-colors duration-150"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3 font-mono">
                        <span className="text-xs text-[#10B981] bg-[#09090B] border border-[#27272A] px-2.5 py-1 rounded-lg">
                          {pack.badge}
                        </span>
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <span className="text-lg font-semibold text-[#FAFAFA]">
                            ${pack.price}
                          </span>
                          {pack.regularPrice !== undefined &&
                            pack.regularPrice > pack.price && (
                              <span className="text-xs text-[#F59E0B] line-through">
                                ${pack.regularPrice}
                              </span>
                            )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA] leading-snug">
                          {pack.title}
                        </h3>
                        <p className="text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                          {pack.description}
                        </p>
                      </div>

                      <PromptSnippetBox
                        snippet={pack.samplePreview || pack.description}
                      />
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <BuyProductButton
                        product={product}
                        label="Buy Now"
                        className="flex-1 px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-xs font-semibold text-center transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                      />
                      <Link
                        href={`/products/${pack.slug}`}
                        className="px-4 py-2.5 rounded-xl bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                      >
                        View Details
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Client-Side Interactive Prompt Library */}
        <PromptLibraryClient initialData={initialData} />
      </div>
    </div>
  );
}
