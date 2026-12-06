import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import {
  deleteCatalogItem,
  normalizeSlug,
  parseLineListField,
  parseListField,
  updateCatalogItem,
  type CatalogItemInput,
  type CatalogItemStatus,
  type CatalogItemType,
} from "@/lib/catalog-items";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Forbidden: Admin access required" },
      { status: 403 }
    );
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Record<string, unknown>;
    const updates: Partial<CatalogItemInput> = {};

    if (body.type === "prompt" || body.type === "guide") {
      updates.type = body.type as CatalogItemType;
    }

    if (typeof body.title === "string") {
      const title = body.title.trim();
      if (!title) {
        return NextResponse.json(
          { error: "Title cannot be empty." },
          { status: 400 }
        );
      }
      updates.title = title;
    }

    if (typeof body.slug === "string") {
      const slug = normalizeSlug(body.slug);
      if (!slug) {
        return NextResponse.json(
          { error: "Slug cannot be empty." },
          { status: 400 }
        );
      }
      updates.slug = slug;
    }

    if (typeof body.description === "string") {
      const description = body.description.trim();
      if (!description) {
        return NextResponse.json(
          { error: "Description cannot be empty." },
          { status: 400 }
        );
      }
      updates.description = description;
    }

    if (body.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isFinite(price) || price < 0) {
        return NextResponse.json(
          { error: "Price must be a valid non-negative number." },
          { status: 400 }
        );
      }
      updates.price = price;
    }

    if (body.regularPrice !== undefined) {
      if (
        body.regularPrice === null ||
        String(body.regularPrice).trim() === ""
      ) {
        updates.regularPrice = undefined;
      } else {
        const regularPrice = Number(body.regularPrice);
        if (!Number.isFinite(regularPrice) || regularPrice < 0) {
          return NextResponse.json(
            { error: "Regular price must be a valid non-negative number." },
            { status: 400 }
          );
        }
        updates.regularPrice = regularPrice;
      }
    }

    if (typeof body.badge === "string") {
      updates.badge = body.badge.trim();
    }

    if (body.deliverables !== undefined) {
      updates.deliverables = parseListField(body.deliverables);
    }

    if (body.samplePreview !== undefined) {
      updates.samplePreview =
        typeof body.samplePreview === "string"
          ? body.samplePreview.trim() || undefined
          : undefined;
    }

    if (body.chapters !== undefined) {
      updates.chapters = parseLineListField(body.chapters);
    }

    if (body.assetUrl !== undefined) {
      updates.assetUrl =
        typeof body.assetUrl === "string"
          ? body.assetUrl.trim() || undefined
          : undefined;
    }

    if (body.status === "published" || body.status === "draft") {
      updates.status = body.status as CatalogItemStatus;
    }

    const item = await updateCatalogItem(id, updates);
    if (!item) {
      return NextResponse.json(
        { error: "Catalog item not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ item });
  } catch (error: unknown) {
    const errObj = error as { code?: number };
    if (errObj?.code === 11000) {
      return NextResponse.json(
        { error: "Another item with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("[PATCH /api/admin/items/[id]] Error:", error);
    return NextResponse.json(
      { error: "Failed to update catalog item" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Forbidden: Admin access required" },
      { status: 403 }
    );
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteCatalogItem(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Catalog item not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("[DELETE /api/admin/items/[id]] Error:", error);
    return NextResponse.json(
      { error: "Failed to delete catalog item" },
      { status: 500 }
    );
  }
}
