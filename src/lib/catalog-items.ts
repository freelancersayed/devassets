import { ObjectId } from "mongodb";
import { getCollections, type CatalogItemDoc } from "@/lib/db";
import type { CatalogProduct } from "@/data/products/types";
import {
  javascriptPatternsProduct,
  reactEnterpriseProduct,
  technicalSeoToolkitProduct,
  fullstackArchitecturePromptsProduct,
  uiUxProductDesignPromptsProduct,
  technicalSeoPromptsProduct,
} from "@/data/products";

export type CatalogItemType = "prompt" | "guide";
export type CatalogItemStatus = "published" | "draft";

export interface CatalogItem {
  id: string;
  type: CatalogItemType;
  title: string;
  slug: string;
  description: string;
  price: number;
  regularPrice?: number;
  badge: string;
  deliverables: string[];
  samplePreview?: string;
  chapters?: string[];
  assetUrl?: string;
  status: CatalogItemStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CatalogItemInput {
  type: CatalogItemType;
  title: string;
  slug: string;
  description: string;
  price: number;
  regularPrice?: number;
  badge: string;
  deliverables: string[];
  samplePreview?: string;
  chapters?: string[];
  assetUrl?: string;
  status: CatalogItemStatus;
}

const KNOWN_LEGACY_PRODUCTS: Record<string, CatalogProduct> = {
  [javascriptPatternsProduct.slug]: javascriptPatternsProduct,
  [reactEnterpriseProduct.slug]: reactEnterpriseProduct,
  [technicalSeoToolkitProduct.slug]: technicalSeoToolkitProduct,
  [fullstackArchitecturePromptsProduct.slug]: fullstackArchitecturePromptsProduct,
  [uiUxProductDesignPromptsProduct.slug]: uiUxProductDesignPromptsProduct,
  [technicalSeoPromptsProduct.slug]: technicalSeoPromptsProduct,
};

const INITIAL_CATALOG_SEEDS: Omit<CatalogItemDoc, "_id">[] = [
  {
    id: "seed-guide-js-patterns",
    type: "guide",
    title: "Advanced JavaScript Patterns & Engine Toolkit",
    slug: javascriptPatternsProduct.slug,
    description: javascriptPatternsProduct.description,
    price: 29,
    regularPrice: 59,
    badge: ".ZIP Archive + 85-Page PDF",
    deliverables: javascriptPatternsProduct.deliverables,
    chapters: javascriptPatternsProduct.modules,
    assetUrl: "/api/downloads/javascript-patterns-toolkit",
    status: "published",
    createdAt: new Date("2026-10-06T12:00:00Z"),
    updatedAt: new Date("2026-10-06T12:00:00Z"),
  },
  {
    id: "seed-guide-react-enterprise",
    type: "guide",
    title: "Advanced React Enterprise Starter Kit",
    slug: reactEnterpriseProduct.slug,
    description: reactEnterpriseProduct.description,
    price: 49,
    regularPrice: 79,
    badge: "2 Reference Apps + 30-Page PDF",
    deliverables: reactEnterpriseProduct.deliverables,
    chapters: reactEnterpriseProduct.modules,
    assetUrl: "/api/downloads/react-enterprise-starter-kit",
    status: "published",
    createdAt: new Date("2026-10-05T12:00:00Z"),
    updatedAt: new Date("2026-10-05T12:00:00Z"),
  },
  {
    id: "seed-guide-technical-seo",
    type: "guide",
    title: "Technical SEO & Core Web Vitals Audit Toolkit",
    slug: technicalSeoToolkitProduct.slug,
    description: technicalSeoToolkitProduct.description,
    price: 19,
    regularPrice: 39,
    badge: "JSON-LD Schemas + PDF Audit",
    deliverables: technicalSeoToolkitProduct.deliverables,
    chapters: technicalSeoToolkitProduct.modules,
    assetUrl: "/api/downloads/technical-seo-cwv-toolkit",
    status: "published",
    createdAt: new Date("2026-10-04T12:00:00Z"),
    updatedAt: new Date("2026-10-04T12:00:00Z"),
  },
  {
    id: "seed-prompt-fullstack-arch",
    type: "prompt",
    title: "Full-Stack Next.js & API Architecture Prompts",
    slug: fullstackArchitecturePromptsProduct.slug,
    description: fullstackArchitecturePromptsProduct.description,
    price: 19,
    regularPrice: 39,
    badge: "200+ Prompts • JSON/MD",
    deliverables: fullstackArchitecturePromptsProduct.deliverables,
    samplePreview:
      "Role: Principal Systems Architect. Refactor App Router routes with Zod schemas, idempotent webhooks, and Redis rate limits.",
    chapters: fullstackArchitecturePromptsProduct.modules,
    assetUrl: "/access",
    status: "published",
    createdAt: new Date("2026-10-06T12:00:00Z"),
    updatedAt: new Date("2026-10-06T12:00:00Z"),
  },
  {
    id: "seed-prompt-ui-ux",
    type: "prompt",
    title: "UI/UX Design System & Accessibility Prompts",
    slug: uiUxProductDesignPromptsProduct.slug,
    description: uiUxProductDesignPromptsProduct.description,
    price: 15,
    regularPrice: 29,
    badge: "150+ Prompts • MD/PDF",
    deliverables: uiUxProductDesignPromptsProduct.deliverables,
    samplePreview:
      "Generate a 4px spacing scale and WCAG 2.2 AA contrast token map for dark zinc surfaces (#09090B / #18181B).",
    chapters: uiUxProductDesignPromptsProduct.modules,
    assetUrl: "/access/ui-ux-product-design-prompts",
    status: "published",
    createdAt: new Date("2026-10-05T12:00:00Z"),
    updatedAt: new Date("2026-10-05T12:00:00Z"),
  },
  {
    id: "seed-prompt-seo-schema",
    type: "prompt",
    title: "Technical SEO & Schema Engineering Prompts",
    slug: technicalSeoPromptsProduct.slug,
    description: technicalSeoPromptsProduct.description,
    price: 19,
    regularPrice: 39,
    badge: "120+ Prompts • MD/PDF",
    deliverables: technicalSeoPromptsProduct.deliverables,
    samplePreview:
      "Output nested JSON-LD (@graph for Organization, Product, FAQPage) and diagnose INP/LCP bottlenecks across SSR routes.",
    chapters: technicalSeoPromptsProduct.modules,
    assetUrl: "/access",
    status: "published",
    createdAt: new Date("2026-10-04T12:00:00Z"),
    updatedAt: new Date("2026-10-04T12:00:00Z"),
  },
];

function serializeDoc(doc: CatalogItemDoc): CatalogItem {
  return {
    id: doc._id ? String(doc._id) : doc.id || doc.slug,
    type: doc.type,
    title: doc.title,
    slug: doc.slug,
    description: doc.description,
    price: Number(doc.price) || 0,
    regularPrice:
      typeof doc.regularPrice === "number" ? doc.regularPrice : undefined,
    badge: doc.badge,
    deliverables: Array.isArray(doc.deliverables) ? doc.deliverables : [],
    samplePreview: doc.samplePreview || undefined,
    chapters: Array.isArray(doc.chapters) ? doc.chapters : [],
    assetUrl: doc.assetUrl || undefined,
    status: doc.status === "draft" ? "draft" : "published",
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : String(doc.createdAt || new Date().toISOString()),
    updatedAt:
      doc.updatedAt instanceof Date
        ? doc.updatedAt.toISOString()
        : String(doc.updatedAt || new Date().toISOString()),
  };
}

function getFallbackSeeds(type?: CatalogItemType): CatalogItem[] {
  return INITIAL_CATALOG_SEEDS.filter((item) => !type || item.type === type).map(
    (item) => serializeDoc(item)
  );
}

export function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function parseListField(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/\r?\n|,/)
      .map((entry) => entry.trim())
      .filter(Boolean);
  }
  return [];
}

export function parseLineListField(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/\r?\n/)
      .map((entry) => entry.trim())
      .filter(Boolean);
  }
  return [];
}

function buildIdFilter(id: string): Record<string, unknown> {
  if (ObjectId.isValid(id)) {
    return { $or: [{ _id: new ObjectId(id) }, { id }] };
  }
  return { id };
}

export async function ensureCatalogItemsSeeded(): Promise<void> {
  try {
    const { catalogItems } = await getCollections();
    const count = await catalogItems.countDocuments();
    if (count === 0) {
      try {
        await catalogItems.createIndex({ slug: 1 }, { unique: true });
      } catch {
        // Index may already exist
      }
      await catalogItems.insertMany(INITIAL_CATALOG_SEEDS);
    }
  } catch (err) {
    console.warn(
      "[catalog_items] Seed check skipped (fallback active):",
      (err as Error).message
    );
  }
}

export async function getAllCatalogItemsAdmin(): Promise<CatalogItem[]> {
  try {
    await ensureCatalogItemsSeeded();
    const { catalogItems } = await getCollections();
    const docs = await catalogItems
      .find({})
      .sort({ createdAt: -1, updatedAt: -1 })
      .toArray();
    return docs.map(serializeDoc);
  } catch {
    return getFallbackSeeds();
  }
}

export async function getPublishedCatalogItems(
  type?: CatalogItemType
): Promise<CatalogItem[]> {
  try {
    await ensureCatalogItemsSeeded();
    const { catalogItems } = await getCollections();
    const query: Record<string, unknown> = { status: "published" };
    if (type) query.type = type;

    const docs = await catalogItems
      .find(query)
      .sort({ createdAt: -1, updatedAt: -1 })
      .toArray();
    return docs.map(serializeDoc);
  } catch {
    return getFallbackSeeds(type);
  }
}

export async function getPublishedCatalogItemBySlug(
  slug: string
): Promise<CatalogItem | null> {
  try {
    await ensureCatalogItemsSeeded();
    const { catalogItems } = await getCollections();
    const doc = await catalogItems.findOne({ slug, status: "published" });
    if (doc) return serializeDoc(doc);
  } catch {
    // Fallback below
  }

  const seed = INITIAL_CATALOG_SEEDS.find(
    (item) => item.slug === slug && item.status === "published"
  );
  return seed ? serializeDoc(seed) : null;
}

export async function createCatalogItem(
  input: CatalogItemInput
): Promise<CatalogItem> {
  await ensureCatalogItemsSeeded();
  const { catalogItems } = await getCollections();
  const now = new Date();
  const doc: CatalogItemDoc = {
    type: input.type,
    title: input.title,
    slug: input.slug,
    description: input.description,
    price: input.price,
    regularPrice: input.regularPrice,
    badge: input.badge,
    deliverables: input.deliverables,
    samplePreview: input.samplePreview,
    chapters: input.chapters,
    assetUrl: input.assetUrl,
    status: input.status,
    createdAt: now,
    updatedAt: now,
  };

  const result = await catalogItems.insertOne(doc);
  return serializeDoc({ ...doc, _id: result.insertedId });
}

export async function updateCatalogItem(
  id: string,
  updates: Partial<CatalogItemInput>
): Promise<CatalogItem | null> {
  await ensureCatalogItemsSeeded();
  const { catalogItems } = await getCollections();

  const updateFields: Record<string, unknown> = {
    updatedAt: new Date(),
  };

  if (updates.type !== undefined) updateFields.type = updates.type;
  if (updates.title !== undefined) updateFields.title = updates.title;
  if (updates.slug !== undefined) updateFields.slug = updates.slug;
  if (updates.description !== undefined)
    updateFields.description = updates.description;
  if (updates.price !== undefined) updateFields.price = updates.price;
  if (updates.regularPrice !== undefined)
    updateFields.regularPrice = updates.regularPrice;
  if (updates.badge !== undefined) updateFields.badge = updates.badge;
  if (updates.deliverables !== undefined)
    updateFields.deliverables = updates.deliverables;
  if (updates.samplePreview !== undefined)
    updateFields.samplePreview = updates.samplePreview;
  if (updates.chapters !== undefined) updateFields.chapters = updates.chapters;
  if (updates.assetUrl !== undefined) updateFields.assetUrl = updates.assetUrl;
  if (updates.status !== undefined) updateFields.status = updates.status;

  const updated = await catalogItems.findOneAndUpdate(
    buildIdFilter(id),
    { $set: updateFields },
    { returnDocument: "after" }
  );

  return updated ? serializeDoc(updated) : null;
}

export async function deleteCatalogItem(id: string): Promise<boolean> {
  await ensureCatalogItemsSeeded();
  const { catalogItems } = await getCollections();
  const result = await catalogItems.deleteOne(buildIdFilter(id));
  return result.deletedCount > 0;
}

/**
 * Maps a dynamic database CatalogItem into the CatalogProduct shape
 * used by CheckoutModal, BuyProductButton, ProductCatalog, and /products/[slug].
 */
export function catalogItemToCatalogProduct(item: CatalogItem): CatalogProduct {
  const legacy = KNOWN_LEGACY_PRODUCTS[item.slug];
  const category = item.type === "prompt" ? "prompts" : "pdf";
  const categoryLabel =
    item.type === "prompt"
      ? "AI Prompt Engineering Pack"
      : "Learning Guide & Kit";

  const hashId =
    legacy?.id ||
    item.slug
      .split("")
      .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 900000, 1000);

  return {
    id: hashId,
    slug: item.slug,
    title: item.title,
    category,
    categoryLabel: legacy?.categoryLabel || categoryLabel,
    description: item.description,
    price: item.price.toFixed(2),
    originalPrice: (item.regularPrice ?? item.price).toFixed(2),
    emoji: legacy?.emoji || (item.type === "prompt" ? "🤖" : "📘"),
    badgeColor: legacy?.badgeColor || "text-[#10B981]",
    badgeBg: legacy?.badgeBg || "bg-[#10B981]/10",
    deliverables:
      item.deliverables.length > 0
        ? item.deliverables
        : legacy?.deliverables || ["Full digital package download"],
    features:
      legacy?.features ||
      (item.deliverables.length > 0
        ? item.deliverables.slice(0, 3)
        : [item.badge]),
    fileTree: legacy?.fileTree || [
      `${item.slug}/`,
      "├── package/",
      `├── ${item.type === "prompt" ? "prompts.json" : "manual.pdf"}`,
      "├── LICENSE",
      "└── README.md",
    ],
    modules:
      item.chapters && item.chapters.length > 0
        ? item.chapters
        : legacy?.modules ||
          (item.samplePreview ? [`Sample Preview: ${item.samplePreview}`] : []),
    specs: {
      format: item.badge || legacy?.specs.format || "Digital Download",
      version: legacy?.specs.version || "v2026.1",
      license:
        legacy?.specs.license || "Single-Developer Commercial & Personal Use",
      support: "support@devassets.online",
    },
    fastspringProductId: legacy?.fastspringProductId || `prod_${item.slug}`,
    accessUrl: item.assetUrl || legacy?.accessUrl,
  };
}
