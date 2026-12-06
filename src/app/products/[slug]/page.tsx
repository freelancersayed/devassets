import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LuCheck } from "react-icons/lu";
import { getProductBySlug, getAllSlugs } from "@/data/products";
import {
  catalogItemToCatalogProduct,
  getPublishedCatalogItemBySlug,
} from "@/lib/catalog-items";
import ProductPageClient from "./ProductPageClient";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

async function resolveProductBySlug(slug: string) {
  const dbItem = await getPublishedCatalogItemBySlug(slug);
  if (dbItem) {
    return catalogItemToCatalogProduct(dbItem);
  }
  return getProductBySlug(slug);
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await resolveProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: `https://devassets.online/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.title} | DevAssets`,
      description: product.description,
      url: `https://devassets.online/products/${product.slug}`,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await resolveProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    category: product.category,
    brand: {
      "@type": "Organization",
      name: "DevAssets (Operated by Md Sayed)",
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `https://devassets.online/products/${product.slug}`,
      priceValidUntil: "2027-12-31",
    },
  };

  return (
    <article className="min-h-[75vh] bg-[#09090B] px-6 py-16 text-[#A1A1AA] transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-mono text-[#71717A]"
        >
          <Link href="/" className="hover:text-[#10B981] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/#products"
            className="hover:text-[#10B981] transition-colors"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-[#FAFAFA] font-medium">{product.title}</span>
        </nav>

        {/* Header */}
        <div className="flex items-start gap-4 mb-8">
          <span className="text-5xl">{product.emoji}</span>
          <div>
            <span className="inline-block rounded-full bg-[#18181B] border border-[#27272A] px-3 py-1 text-xs font-mono uppercase text-[#10B981] mb-2">
              {product.categoryLabel || product.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
              {product.title}
            </h1>
            <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
              {product.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: File Tree + Modules */}
          <div className="lg:col-span-2 space-y-8">
            {/* File Tree */}
            <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#FAFAFA] mb-4 flex items-center gap-2">
                <span>📁</span> Package File Tree
              </h2>
              <pre className="text-xs text-[#A1A1AA] leading-relaxed font-mono bg-[#09090B] rounded-xl p-4 border border-[#27272A] overflow-x-auto">
                {product.fileTree.join("\n")}
              </pre>
            </div>

            {/* Module Breakdown */}
            <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#FAFAFA] mb-4 flex items-center gap-2">
                <span>📖</span> Module / Chapter Breakdown
              </h2>
              <ol className="space-y-3">
                {product.modules.map((mod, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#09090B] border border-[#27272A] text-xs font-mono font-bold text-[#10B981] shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-[#A1A1AA]">{mod}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Deliverables */}
            <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#FAFAFA] mb-4 flex items-center gap-2">
                <span>📦</span> What You Get (Enterprise Deliverables)
              </h2>
              <ul className="space-y-3">
                {product.deliverables.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <LuCheck
                      className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro Utility Suite Exclusive Value Proposition & Comparison Matrix */}
            {product.slug === "pro-utility-suite" && (
              <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-b from-amber-950/20 via-slate-900/60 to-slate-900/80 p-6 space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30">
                      🛠️ Commercial Tier ROI Breakdown
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">
                      Why $39 Pays for Itself on Day 1
                    </h3>
                  </div>
                  <Link
                    href="/tools/pro-utility-suite"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:scale-105 transition-all shrink-0"
                  >
                    <span>⚡ Try Pro Workbench &rarr;</span>
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-2.5 pr-4 font-semibold">Capability</th>
                        <th className="py-2.5 px-4 font-semibold text-slate-400">Free Browser Tools</th>
                        <th className="py-2.5 px-4 font-semibold text-amber-400 bg-amber-500/10 rounded-t-lg">DevAssets Pro Suite ($39)</th>
                        <th className="py-2.5 pl-4 font-semibold text-slate-400">SaaS Competitors</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      <tr>
                        <td className="py-3 pr-4 font-medium text-slate-200">Execution Environment</td>
                        <td className="py-3 px-4 text-slate-400">Browser tab only</td>
                        <td className="py-3 px-4 font-semibold text-emerald-400 bg-amber-500/5">Offline Desktop (.EXE & .DMG) + Headless CLI</td>
                        <td className="py-3 pl-4 text-slate-400">Cloud upload required</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-medium text-slate-200">Batch Processing Limits</td>
                        <td className="py-3 px-4 text-slate-400">1 file at a time</td>
                        <td className="py-3 px-4 font-semibold text-emerald-400 bg-amber-500/5">Unlimited (10,000+ files locally)</td>
                        <td className="py-3 pl-4 text-slate-400">Rate-limited / tiered credits</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-medium text-slate-200">CLI & CI/CD Pipelines</td>
                        <td className="py-3 px-4 text-rose-400">❌ Not available</td>
                        <td className="py-3 px-4 font-semibold text-emerald-400 bg-amber-500/5">✅ Full Bash, PowerShell & Node SDK</td>
                        <td className="py-3 pl-4 text-rose-400">❌ Enterprise tier only ($1k+/mo)</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-medium text-slate-200">Full Unminified Source Code</td>
                        <td className="py-3 px-4 text-rose-400">❌ Obfuscated</td>
                        <td className="py-3 px-4 font-semibold text-emerald-400 bg-amber-500/5">✅ 100% TypeScript + React Engines</td>
                        <td className="py-3 pl-4 text-rose-400">❌ Closed proprietary source</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-medium text-slate-200">Commercial Redistribution</td>
                        <td className="py-3 px-4 text-slate-400">Personal / Single user</td>
                        <td className="py-3 px-4 font-semibold text-emerald-400 bg-amber-500/5">✅ Unlimited Client Projects & White-Label</td>
                        <td className="py-3 pl-4 text-rose-400">❌ Resale strictly prohibited</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-medium text-slate-200">Pricing Model</td>
                        <td className="py-3 px-4 text-slate-400">Free with limits</td>
                        <td className="py-3 px-4 font-bold text-amber-300 bg-amber-500/10 rounded-b-lg">$39.00 One-Time Lifetime</td>
                        <td className="py-3 pl-4 text-rose-400">$120 – $360 / year recurring</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                    <span className="text-xl">🛡️</span>
                    <h4 className="text-xs font-bold text-slate-200 mt-1">Air-Gapped Privacy</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Files never touch third-party servers</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                    <span className="text-xl">⚡</span>
                    <h4 className="text-xs font-bold text-slate-200 mt-1">Multi-Core Throughput</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Utilizes all CPU cores via worker pools</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                    <span className="text-xl">📜</span>
                    <h4 className="text-xs font-bold text-slate-200 mt-1">Official Legal Rights</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Indemnity & perpetual commercial grant</p>
                  </div>
                </div>
              </div>
            )}

            {/* UI/UX & Product Design Prompt Library Value & Features Breakdown */}
            {product.slug === "ui-ux-product-design-prompts" && (
              <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6 space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#27272A] pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
                      🎨 Design System &amp; Token Playbook
                    </span>
                    <h3 className="text-xl font-bold text-[#FAFAFA] mt-1">
                      Professional Design System Engineering at $15
                    </h3>
                  </div>
                  <Link
                    href="/access/ui-ux-product-design-prompts"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#09090B] font-bold text-xs shadow-sm shadow-[#10B981]/20 transition-all shrink-0"
                  >
                    <span>⚡ Try Interactive Playbook &rarr;</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <span className="text-2xl">📐</span>
                    <h4 className="text-sm font-bold text-[#FAFAFA]">Figma Auto-Layout to Clean Code</h4>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Transform complex Figma component hierarchies and nested auto-layouts directly into production Tailwind CSS v4 and React JSX with strict token mapping.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <span className="text-2xl">♿</span>
                    <h4 className="text-sm font-bold text-[#FAFAFA]">WCAG 2.2 AA Contrast &amp; Audits</h4>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Evaluate color contrast ratios, focus rings, keyboard navigability, and ARIA attributes before writing a single line of client UI code.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <span className="text-2xl">🎨</span>
                    <h4 className="text-sm font-bold text-[#FAFAFA]">OKLCH &amp; HSL Semantic Tokens</h4>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Generate mathematically cohesive 12-step color palettes with harmonious dark/light mode surface elevations and accessible text contrast.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <span className="text-2xl">✨</span>
                    <h4 className="text-sm font-bold text-[#FAFAFA]">Micro-Interaction Physics</h4>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Create fluid spring animations, skeleton loading sequences, and hover states with copy-paste Framer Motion and Tailwind transition directives.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-[#A1A1AA]">
                    <strong className="text-[#FAFAFA]">FastSpring Instant Delivery:</strong> Includes .ZIP file with JSON token scales, Markdown playbooks, printable PDF, and interactive online studio access.
                  </div>
                  <span className="text-xs font-mono font-bold text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20 px-2.5 py-1 rounded-lg">
                    100% Client-Side Privacy
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right column: Specs + Buy */}
          <div className="space-y-6">
            {/* Technical Specifications */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <span>⚙️</span> Technical Specifications
              </h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-slate-500 text-xs uppercase tracking-wider font-semibold">
                    Format
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-300 mt-0.5">
                    {product.specs.format}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 text-xs uppercase tracking-wider font-semibold">
                    Version
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-300 mt-0.5">
                    {product.specs.version}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 text-xs uppercase tracking-wider font-semibold">
                    License
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-300 mt-0.5">
                    {product.specs.license}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#71717A] text-xs font-mono uppercase tracking-wider">
                    Support
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${product.specs.support}`}
                      className="text-[#10B981] hover:text-[#34D399] font-mono hover:underline"
                    >
                      {product.specs.support}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Purchase Card */}
            <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 sticky top-24 shadow-2xl">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-[#FAFAFA]">
                  ${product.price}
                </span>
                <span className="text-sm font-medium line-through text-[#71717A]">
                  ${product.originalPrice}
                </span>
                <span className="text-xs font-mono font-semibold text-[#10B981]">
                  USD
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA] mb-6 font-mono">
                One-time purchase • Instant access • Free minor updates
              </p>

              <ProductPageClient product={product} />

              <p className="text-center text-[10px] text-[#71717A] mt-3 font-mono">
                🔒 256-bit SSL encrypted • Secure payment processing
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
