import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import {
  createCatalogItem,
  getAllCatalogItemsAdmin,
  normalizeSlug,
  parseLineListField,
  parseListField,
  type CatalogItemInput,
  type CatalogItemStatus,
  type CatalogItemType,
} from "@/lib/catalog-items";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Forbidden: Admin access required" },
      { status: 403 }
    );
  }

  try {
    const items = await getAllCatalogItemsAdmin();
    return NextResponse.json({ items });
  } catch (error) {
    console.error("[GET /api/admin/items] Error:", error);
    return NextResponse.json(
      { error: "Failed to load catalog items" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Forbidden: Admin access required" },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const type: CatalogItemType =
      body.type === "guide" ? "guide" : "prompt";
    const title = String(body.title || "").trim();
    const slug = normalizeSlug(String(body.slug || title));
    const description = String(body.description || "").trim();
    const price = Number(body.price);
    const regularPrice =
      body.regularPrice !== undefined &&
      body.regularPrice !== null &&
      String(body.regularPrice).trim() !== ""
        ? Number(body.regularPrice)
        : undefined;
    const badge = String(body.badge || "").trim();
    const deliverables = parseListField(body.deliverables);
    const samplePreview =
      typeof body.samplePreview === "string"
        ? body.samplePreview.trim() || undefined
        : undefined;
    const chapters = parseLineListField(body.chapters);
    const assetUrl =
      typeof body.assetUrl === "string"
        ? body.assetUrl.trim() || undefined
        : undefined;
    const status: CatalogItemStatus =
      body.status === "draft" ? "draft" : "published";

    if (!title || !slug || !description) {
      return NextResponse.json(
        { error: "Title, slug, and description are required." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json(
        { error: "Price must be a valid non-negative number." },
        { status: 400 }
      );
    }

    if (
      regularPrice !== undefined &&
      (!Number.isFinite(regularPrice) || regularPrice < 0)
    ) {
      return NextResponse.json(
        { error: "Regular price must be a valid non-negative number." },
        { status: 400 }
      );
    }

    const input: CatalogItemInput = {
      type,
      title,
      slug,
      description,
      price,
      regularPrice,
      badge: badge || (type === "prompt" ? "JSON / Markdown" : "PDF + Source"),
      deliverables,
      samplePreview,
      chapters,
      assetUrl,
      status,
    };

    const item = await createCatalogItem(input);
    return NextResponse.json({ item }, { status: 201 });
  } catch (error: unknown) {
    const errObj = error as { code?: number };
    if (errObj?.code === 11000) {
      return NextResponse.json(
        { error: "An item with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("[POST /api/admin/items] Error:", error);
    return NextResponse.json(
      { error: "Failed to create catalog item" },
      { status: 500 }
    );
  }
}
