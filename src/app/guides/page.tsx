import type { Metadata } from "next";
import ProductCatalog from "@/components/ProductCatalog";
import {
  proUtilitySuiteProduct,
  starterSingleAssetProduct,
  allAccessPass30DayProduct,
  allInOneLifetimeBundleProduct,
} from "@/data/products";
import {
  catalogItemToCatalogProduct,
  getPublishedCatalogItems,
} from "@/lib/catalog-items";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learning Guides, Starter Kits & Bundles",
  description:
    "Browse production-tested JavaScript & React starter kits, technical SEO audit blueprints, prompt engineering packs, and all-access bundles.",
  alternates: {
    canonical: "https://devassets.online/guides",
  },
  openGraph: {
    title: "Learning Guides & Engineering Kits | DevAssets",
    description:
      "Production-tested JavaScript & React manuals, starter codebases, technical SEO blueprints, and prompt engineering packs.",
    url: "https://devassets.online/guides",
    type: "website",
  },
};

export default async function GuidesCatalogPage() {
  const publishedDbItems = await getPublishedCatalogItems();
  const dynamicCatalogProducts = publishedDbItems.map(
    catalogItemToCatalogProduct
  );

  const allItems = [
    proUtilitySuiteProduct,
    ...dynamicCatalogProducts,
    starterSingleAssetProduct,
    allAccessPass30DayProduct,
    allInOneLifetimeBundleProduct,
  ];

  return (
    <div className="min-h-screen bg-[#09090B] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="font-mono text-xs text-[#10B981]">
            02 / Learning Guides &amp; Kits
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#FAFAFA] leading-tight">
            Production Kits &amp; Technical Manuals
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl text-pretty">
            TypeScript reference codebases, unit-tested engineering patterns, and printable architecture manuals built for commercial web applications.
          </p>
        </header>

        <ProductCatalog items={allItems} />
      </div>
    </div>
  );
}
