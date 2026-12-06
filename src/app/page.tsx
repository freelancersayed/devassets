import Link from "next/link";
import { LuCheck } from "react-icons/lu";
import Hero from "@/components/Hero";
import BuyProductButton from "@/components/BuyProductButton";
import PromptSnippetBox from "@/components/PromptSnippetBox";
import {
  allAccessPass30DayProduct,
  allInOneLifetimeBundleProduct,
} from "@/data/products";
import {
  catalogItemToCatalogProduct,
  getPublishedCatalogItems,
} from "@/lib/catalog-items";

export const dynamic = "force-dynamic";

const TOP_TOOLS = [
  {
    slug: "pdf-to-word",
    title: "PDF to Word / Text",
    format: ".PDF → .DOCX",
    description:
      "Extract structured text and generate clean Word or plain-text files directly in browser memory.",
  },
  {
    slug: "image-to-text",
    title: "Image to Text OCR",
    format: "IMG → TXT (WASM)",
    description:
      "Recognize readable text from PNG, JPG, and WebP screenshots using a local WebAssembly OCR engine.",
  },
  {
    slug: "video-to-audio",
    title: "Video to Audio Detacher",
    format: "MP4 → .WAV",
    description:
      "Detach uncompressed PCM audio tracks from MP4, WebM, and MOV containers via Web Audio API.",
  },
];

function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

function CheckIcon() {
  return (
    <LuCheck
      className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
      aria-hidden="true"
    />
  );
}

export default async function HomePage() {
  const [publishedGuides, publishedPrompts] = await Promise.all([
    getPublishedCatalogItems("guide"),
    getPublishedCatalogItems("prompt"),
  ]);

  const topGuides = publishedGuides.slice(0, 3);
  const topPrompts = publishedPrompts.slice(0, 3);

  return (
    <div className="bg-[#09090B]">
      {/* A. HERO SECTION (Split Architectural Layout) */}
      <Hero />

      {/* B. STEP 1 — TOP USED TOOLS (Top 3 Only) */}
      <section
        id="tools"
        aria-labelledby="step-tools-heading"
        className="py-16 sm:py-24 border-b border-[#27272A] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#10B981]">
                01 / Top Used Tools
              </p>
              <h2
                id="step-tools-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] leading-tight"
              >
                Browser-Native Utilities
              </h2>
            </div>

            <Link
              href="/tools"
              className="text-sm font-medium text-[#10B981] hover:text-[#34D399] transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Explore all tools</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOP_TOOLS.map((tool) => (
              <article
                key={tool.slug}
                className="rounded-2xl border border-[#27272A] hover:border-[#10B981]/50 bg-[#18181B] p-6 flex flex-col justify-between gap-6 transition-colors duration-150"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#10B981] bg-[#09090B] border border-[#27272A] px-2.5 py-1 rounded-lg">
                      {tool.format}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      <span>Client-Side &bull; 0 KB Upload</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/tools/${tool.slug}`}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <span>Launch Tool</span>
                  <span className="text-[#10B981]" aria-hidden="true">
                    &nearr;
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. STEP 2 — TOP SELLING GUIDES & KITS (Top 3 Only) */}
      <section
        id="guides"
        aria-labelledby="step-guides-heading"
        className="py-16 sm:py-24 border-b border-[#27272A] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#10B981]">
                02 / Top Selling Guides
              </p>
              <h2
                id="step-guides-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] leading-tight"
              >
                Production Kits &amp; Technical Manuals
              </h2>
            </div>

            <Link
              href="/guides"
              className="text-sm font-medium text-[#10B981] hover:text-[#34D399] transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Browse all guides</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topGuides.map((guide) => {
              const product = catalogItemToCatalogProduct(guide);
              const bullets = guide.deliverables.slice(0, 3);

              return (
                <article
                  key={guide.id}
                  className="rounded-2xl border border-[#27272A] hover:border-[#10B981]/50 bg-[#18181B] p-6 flex flex-col justify-between gap-6 transition-colors duration-150"
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs text-[#A1A1AA] bg-[#09090B] border border-[#27272A] px-2.5 py-1 rounded-lg">
                        {guide.badge}
                      </span>
                      <div className="flex items-baseline gap-2 font-mono tabular-nums shrink-0">
                        <span className="text-xl font-semibold text-[#FAFAFA]">
                          {formatUsd(guide.price)}
                        </span>
                        {guide.regularPrice !== undefined &&
                          guide.regularPrice > guide.price && (
                            <span className="text-xs text-[#F59E0B] line-through">
                              Regular {formatUsd(guide.regularPrice)}
                            </span>
                          )}
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA] leading-snug">
                      {guide.title}
                    </h3>

                    <ul className="space-y-2.5 pt-2 border-t border-[#27272A] text-sm text-[#A1A1AA]">
                      {bullets.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckIcon />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <BuyProductButton
                      product={product}
                      label="Buy Now"
                      className="flex-1 px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-xs font-semibold text-center transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                    />
                    <Link
                      href={`/products/${guide.slug}`}
                      className="px-4 py-2.5 rounded-xl bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. STEP 3 — TOP AI PROMPTS (Top 3 Only) */}
      <section
        id="prompts"
        aria-labelledby="step-prompts-heading"
        className="py-16 sm:py-24 border-b border-[#27272A] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#10B981]">
                03 / Top AI Prompts
              </p>
              <h2
                id="step-prompts-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] leading-tight"
              >
                Structured Prompt Engineering Packs
              </h2>
            </div>

            <Link
              href="/prompts"
              className="text-sm font-medium text-[#10B981] hover:text-[#34D399] transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              <span>View all prompts</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topPrompts.map((promptItem) => {
              const product = catalogItemToCatalogProduct(promptItem);
              const snippet =
                promptItem.samplePreview || promptItem.description;

              return (
                <article
                  key={promptItem.id}
                  className="rounded-2xl border border-[#27272A] hover:border-[#10B981]/50 bg-[#18181B] p-6 flex flex-col justify-between gap-5 transition-colors duration-150"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 font-mono">
                      <span className="text-xs text-[#10B981] bg-[#09090B] border border-[#27272A] px-2.5 py-1 rounded-lg">
                        {promptItem.badge}
                      </span>
                      <span className="text-xl font-semibold text-[#FAFAFA] tabular-nums">
                        {formatUsd(promptItem.price)}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA] leading-snug">
                      {promptItem.title}
                    </h3>

                    <PromptSnippetBox snippet={snippet} />
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <BuyProductButton
                      product={product}
                      label="Buy Now"
                      className="flex-1 px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-xs font-semibold text-center transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                    />
                    <Link
                      href={`/products/${promptItem.slug}`}
                      className="px-4 py-2.5 rounded-xl bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. COMPACT ALL-ACCESS PASS STRIP (Before Footer) */}
      <section
        id="all-access"
        aria-labelledby="all-access-heading"
        className="py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs text-[#10B981]">
                04 / Flexible Access Options
              </p>
              <h2
                id="all-access-heading"
                className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA]"
              >
                30-Day Prepaid Pass ($29) &amp; All-in-One Lifetime Bundle ($69)
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Non-recurring one-time payment with zero auto-renewal. Unlock unlimited browser utilities, prompt packs, and technical manuals immediately after checkout.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono">
              <BuyProductButton
                product={allAccessPass30DayProduct}
                label="Get All-Access ($29)"
                className="px-5 py-3 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] font-sans text-sm font-semibold transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              />
              <BuyProductButton
                product={allInOneLifetimeBundleProduct}
                label="Lifetime Bundle ($69)"
                className="px-5 py-3 rounded-xl bg-[#09090B] hover:bg-[#27272A] active:scale-[0.98] border border-[#27272A] text-[#FAFAFA] font-sans text-sm font-medium transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
