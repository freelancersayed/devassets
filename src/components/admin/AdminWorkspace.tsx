"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LuBookOpen,
  LuCheck,
  LuExternalLink,
  LuLoaderCircle,
  LuLogOut,
  LuPencil,
  LuPlus,
  LuSearch,
  LuSparkles,
  LuTrash2,
  LuTriangleAlert,
} from "react-icons/lu";
import { signOut } from "@/lib/auth-client";
import type {
  CatalogItem,
  CatalogItemStatus,
  CatalogItemType,
} from "@/lib/catalog-items";

interface AdminWorkspaceProps {
  initialItems: CatalogItem[];
  adminUser: {
    name: string;
    email: string;
  };
}

interface FormState {
  title: string;
  slug: string;
  price: string;
  regularPrice: string;
  badge: string;
  description: string;
  deliverables: string;
  samplePreview: string;
  chapters: string;
  assetUrl: string;
  status: CatalogItemStatus;
}

const ADMIN_TABS: ReadonlyArray<{
  id: CatalogItemType;
  label: string;
  singular: string;
  icon: typeof LuSparkles;
}> = [
  {
    id: "prompt",
    label: "Prompts",
    singular: "Prompt Pack",
    icon: LuSparkles,
  },
  {
    id: "guide",
    label: "Learning Guides",
    singular: "Learning Guide",
    icon: LuBookOpen,
  },
];

function createEmptyForm(type: CatalogItemType): FormState {
  return {
    title: "",
    slug: "",
    price: type === "prompt" ? "19" : "29",
    regularPrice: type === "prompt" ? "39" : "59",
    badge:
      type === "prompt" ? "200+ Prompts • JSON/MD" : "85-Page PDF + .ZIP",
    description: "",
    deliverables: "",
    samplePreview: "",
    chapters: "",
    assetUrl: "",
    status: "published",
  };
}

function slugifyTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminWorkspace({
  initialItems,
  adminUser,
}: AdminWorkspaceProps) {
  const router = useRouter();
  const [items, setItems] = useState<CatalogItem[]>(initialItems);
  const [activeTab, setActiveTab] = useState<CatalogItemType>("prompt");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState<FormState>(() => createEmptyForm("prompt"));
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const activeTabMeta =
    ADMIN_TABS.find((t) => t.id === activeTab) || ADMIN_TABS[0];

  const counts = useMemo(() => {
    const prompts = items.filter((i) => i.type === "prompt");
    const guides = items.filter((i) => i.type === "guide");
    return {
      promptTotal: prompts.length,
      promptPublished: prompts.filter((i) => i.status === "published").length,
      guideTotal: guides.length,
      guidePublished: guides.filter((i) => i.status === "published").length,
    };
  }, [items]);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (item.type !== activeTab) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    });
  }, [items, activeTab, searchQuery]);

  const handleTabSwitch = (nextTab: CatalogItemType) => {
    setActiveTab(nextTab);
    setEditingId(null);
    setSlugTouched(false);
    setForm(createEmptyForm(nextTab));
    setConfirmDeleteId(null);
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const resetForm = () => {
    setEditingId(null);
    setSlugTouched(false);
    setForm(createEmptyForm(activeTab));
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: !slugTouched && !editingId ? slugifyTitle(title) : prev.slug,
    }));
  };

  const handleEditStart = (item: CatalogItem) => {
    setActiveTab(item.type);
    setEditingId(item.id);
    setSlugTouched(true);
    setConfirmDeleteId(null);
    setErrorMsg(null);
    setSuccessMsg(null);
    setForm({
      title: item.title,
      slug: item.slug,
      price: String(item.price),
      regularPrice:
        item.regularPrice !== undefined ? String(item.regularPrice) : "",
      badge: item.badge,
      description: item.description,
      deliverables: item.deliverables.join("\n"),
      samplePreview: item.samplePreview || "",
      chapters: (item.chapters || []).join("\n"),
      assetUrl: item.assetUrl || "",
      status: item.status,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsSaving(true);

    const payload = {
      type: activeTab,
      title: form.title.trim(),
      slug: form.slug.trim() || slugifyTitle(form.title),
      price: Number(form.price),
      regularPrice:
        form.regularPrice.trim() !== "" ? Number(form.regularPrice) : undefined,
      badge: form.badge.trim(),
      description: form.description.trim(),
      deliverables: form.deliverables,
      samplePreview:
        activeTab === "prompt" ? form.samplePreview.trim() : undefined,
      chapters: activeTab === "guide" ? form.chapters : undefined,
      assetUrl: form.assetUrl.trim() || undefined,
      status: form.status,
    };

    try {
      const endpoint = editingId
        ? `/api/admin/items/${encodeURIComponent(editingId)}`
        : "/api/admin/items";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to save catalog item.");
        setIsSaving(false);
        return;
      }

      const savedItem = data.item as CatalogItem;
      if (editingId) {
        setItems((prev) =>
          prev.map((entry) => (entry.id === savedItem.id ? savedItem : entry))
        );
        setSuccessMsg(`Updated "${savedItem.title}".`);
      } else {
        setItems((prev) => [savedItem, ...prev]);
        setSuccessMsg(`Created "${savedItem.title}".`);
      }

      resetForm();
      router.refresh();
    } catch {
      setErrorMsg("Network error while saving catalog item.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (item: CatalogItem) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsDeletingId(item.id);

    try {
      const res = await fetch(
        `/api/admin/items/${encodeURIComponent(item.id)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to delete item.");
        setIsDeletingId(null);
        return;
      }

      setItems((prev) => prev.filter((entry) => entry.id !== item.id));
      if (editingId === item.id) {
        resetForm();
      }
      setConfirmDeleteId(null);
      setSuccessMsg(`Deleted "${item.title}".`);
      router.refresh();
    } catch {
      setErrorMsg("Network error while deleting catalog item.");
    } finally {
      setIsDeletingId(null);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          window.location.href = "/";
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#A1A1AA]">
      {/* TOP BAR NAVIGATION */}
      <header className="border-b border-[#27272A] bg-[#09090B] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#18181B] border border-[#27272A] text-[#10B981] flex items-center justify-center font-mono text-xs font-semibold shrink-0">
              &gt;_
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#10B981] font-medium">
                  ADMIN // DEVASSETS
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA] truncate">
                {adminUser.name} ({adminUser.email})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#18181B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors"
            >
              <span>View Live Site</span>
              <LuExternalLink className="w-3.5 h-3.5 text-[#10B981]" />
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#18181B] hover:bg-rose-950/40 border border-[#27272A] hover:border-rose-500/40 text-xs font-medium text-[#A1A1AA] hover:text-rose-300 transition-colors cursor-pointer disabled:opacity-50"
            >
              <LuLogOut className="w-3.5 h-3.5" />
              <span>{isSigningOut ? "Signing out..." : "Sign Out"}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* SUMMARY STRIP (2 Real Metric Cards Only) */}
        <section
          aria-label="Published inventory metrics"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#A1A1AA]">
                Published Prompts
              </p>
              <p className="text-3xl font-semibold text-[#FAFAFA] tabular-nums tracking-[-0.03em]">
                {counts.promptPublished}
              </p>
              <p className="text-xs font-mono text-[#A1A1AA] tabular-nums">
                {counts.promptTotal} total in catalog
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-center text-[#10B981]">
              <LuSparkles className="w-5 h-5" />
            </div>
          </div>

          <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#A1A1AA]">
                Published Learning Guides
              </p>
              <p className="text-3xl font-semibold text-[#FAFAFA] tabular-nums tracking-[-0.03em]">
                {counts.guidePublished}
              </p>
              <p className="text-xs font-mono text-[#A1A1AA] tabular-nums">
                {counts.guideTotal} total in catalog
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-center text-[#10B981]">
              <LuBookOpen className="w-5 h-5" />
            </div>
          </div>
        </section>

        {/* MODULAR SECTION TABS */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-4">
          <nav
            aria-label="Admin sections"
            className="flex items-center gap-2 bg-[#18181B] border border-[#27272A] rounded-xl p-1"
          >
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const tabCount =
                tab.id === "prompt" ? counts.promptTotal : counts.guideTotal;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabSwitch(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#10B981] text-[#09090B] font-semibold"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded tabular-nums ${
                      isActive
                        ? "bg-[#09090B]/15 text-[#09090B]"
                        : "bg-[#09090B] text-[#A1A1AA] border border-[#27272A]"
                    }`}
                  >
                    {tabCount}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="relative w-full sm:w-72">
            <label htmlFor="admin-item-search" className="sr-only">
              Filter {activeTabMeta.label}
            </label>
            <LuSearch className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="admin-item-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTabMeta.label.toLowerCase()}...`}
              className="w-full rounded-xl bg-[#18181B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 pl-10 pr-4 py-2 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/60 outline-none transition-colors"
            />
          </div>
        </div>

        {/* WORKSPACE GRID: FORM LEFT (5 COLS) + LIST RIGHT (7 COLS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: CREATE / EDIT FORM */}
          <section
            aria-labelledby="admin-form-heading"
            className="lg:col-span-5 rounded-2xl border border-[#27272A] bg-[#18181B] p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#27272A] pb-4">
              <div>
                <p className="font-mono text-xs text-[#10B981]">
                  {editingId ? "Edit Entry" : "New Entry"}
                </p>
                <h2
                  id="admin-form-heading"
                  className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]"
                >
                  {editingId
                    ? `Update ${activeTabMeta.singular}`
                    : `Create ${activeTabMeta.singular}`}
                </h2>
              </div>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-3 py-1.5 rounded-lg bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2.5">
                <LuTriangleAlert className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/40 text-[#10B981] text-xs flex items-center gap-2.5">
                <LuCheck className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div className="space-y-1.5">
                <label
                  htmlFor="item-title"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Title
                </label>
                <input
                  id="item-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder={
                    activeTab === "prompt"
                      ? "Full-Stack Next.js & API Architecture Prompts"
                      : "Advanced JavaScript Patterns & Engine Toolkit"
                  }
                  className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors"
                />
              </div>

              {/* Slug */}
              <div className="space-y-1.5">
                <label
                  htmlFor="item-slug"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Slug
                </label>
                <input
                  id="item-slug"
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setForm((prev) => ({ ...prev, slug: e.target.value }));
                  }}
                  onBlur={() =>
                    setForm((prev) => ({
                      ...prev,
                      slug: slugifyTitle(prev.slug || prev.title),
                    }))
                  }
                  placeholder="my-catalog-slug"
                  className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm font-mono text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors"
                />
              </div>

              {/* Price & Regular Price */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="item-price"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Price (USD)
                  </label>
                  <input
                    id="item-price"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#FAFAFA] outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="item-regular-price"
                    className="block text-xs font-medium text-[#F59E0B]"
                  >
                    Regular Price (USD)
                  </label>
                  <input
                    id="item-regular-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.regularPrice}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        regularPrice: e.target.value,
                      }))
                    }
                    placeholder="Optional"
                    className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B]/40 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#F59E0B] placeholder-[#A1A1AA]/50 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Format Tag & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="item-badge"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    {activeTab === "prompt"
                      ? "Format / Count Tag"
                      : "Format / Pages Tag"}
                  </label>
                  <input
                    id="item-badge"
                    type="text"
                    required
                    value={form.badge}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, badge: e.target.value }))
                    }
                    placeholder={
                      activeTab === "prompt"
                        ? "200+ Prompts • JSON/MD"
                        : "85-Page PDF + .ZIP"
                    }
                    className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm font-mono text-[#FAFAFA] outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="item-status"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Status
                  </label>
                  <select
                    id="item-status"
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status:
                          e.target.value === "draft" ? "draft" : "published",
                      }))
                    }
                    className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm text-[#FAFAFA] outline-none transition-colors"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Short Description */}
              <div className="space-y-1.5">
                <label
                  htmlFor="item-description"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Short Description
                </label>
                <textarea
                  id="item-description"
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Concise summary of deliverables and technical scope."
                  className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors resize-y"
                />
              </div>

              {/* Deliverables */}
              <div className="space-y-1.5">
                <label
                  htmlFor="item-deliverables"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Deliverables (one per line or comma-separated)
                </label>
                <textarea
                  id="item-deliverables"
                  rows={3}
                  value={form.deliverables}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      deliverables: e.target.value,
                    }))
                  }
                  placeholder={
                    activeTab === "prompt"
                      ? "200+ system prompts in JSON & Markdown\nTypeScript Zod contract examples\nPrintable PDF reference"
                      : "50+ modular JS/TS utility files\nJest unit test suite\n85-page PDF technical manual"
                  }
                  className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors resize-y"
                />
              </div>

              {/* Type-specific section */}
              {activeTab === "prompt" ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor="item-sample-preview"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Sample Prompt Preview (monospace)
                  </label>
                  <textarea
                    id="item-sample-preview"
                    rows={3}
                    value={form.samplePreview}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        samplePreview: e.target.value,
                      }))
                    }
                    placeholder="Role: Principal Systems Architect. Refactor App Router routes..."
                    className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-xs font-mono text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors resize-y"
                  />
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label
                    htmlFor="item-chapters"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Chapters / Table of Contents (one per line)
                  </label>
                  <textarea
                    id="item-chapters"
                    rows={4}
                    value={form.chapters}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, chapters: e.target.value }))
                    }
                    placeholder={
                      "Module 1: V8 Engine Internals\nModule 2: Closures & Execution Context\nModule 3: Async Concurrency Patterns"
                    }
                    className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-xs font-mono text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors resize-y"
                  />
                </div>
              )}

              {/* Asset URL */}
              <div className="space-y-1.5">
                <label
                  htmlFor="item-asset-url"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Asset / Download URL
                </label>
                <input
                  id="item-asset-url"
                  type="text"
                  value={form.assetUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, assetUrl: e.target.value }))
                  }
                  placeholder="/api/downloads/asset-slug"
                  className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-3.5 py-2.5 text-sm font-mono text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-sm font-semibold transition-[background-color,transform] duration-150 cursor-pointer disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <LuLoaderCircle className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    {!editingId && <LuPlus className="w-4 h-4" />}
                    <span>
                      {editingId
                        ? `Save ${activeTabMeta.singular}`
                        : `Create ${activeTabMeta.singular}`}
                    </span>
                  </>
                )}
              </button>
            </form>
          </section>

          {/* RIGHT COLUMN: ITEM INVENTORY LIST */}
          <section
            aria-labelledby="admin-list-heading"
            className="lg:col-span-7 rounded-2xl border border-[#27272A] bg-[#18181B] overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#27272A] flex items-center justify-between gap-4">
              <div>
                <h2
                  id="admin-list-heading"
                  className="text-base font-semibold text-[#FAFAFA]"
                >
                  {activeTabMeta.label} Catalog
                </h2>
                <p className="text-xs font-mono text-[#A1A1AA] tabular-nums">
                  {visibleItems.length} item
                  {visibleItems.length === 1 ? "" : "s"} shown
                </p>
              </div>
            </div>

            {visibleItems.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <p className="text-sm font-medium text-[#FAFAFA]">
                  No {activeTabMeta.label.toLowerCase()} found
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  Create a new {activeTabMeta.singular.toLowerCase()} using the
                  form on the left or clear your search filter.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#27272A]">
                {visibleItems.map((item) => {
                  const isConfirming = confirmDeleteId === item.id;
                  const isDeleting = isDeletingId === item.id;
                  const isPublished = item.status === "published";

                  return (
                    <div
                      key={item.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#09090B]/40 transition-colors"
                    >
                      <div className="space-y-2 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-mono border ${
                              isPublished
                                ? "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30"
                                : "text-[#A1A1AA] bg-[#09090B] border-[#27272A]"
                            }`}
                          >
                            {isPublished ? "Published" : "Draft"}
                          </span>
                          <span className="font-mono text-xs text-[#A1A1AA] bg-[#09090B] border border-[#27272A] px-2 py-0.5 rounded">
                            {item.badge}
                          </span>
                        </div>

                        <h3 className="text-base font-semibold text-[#FAFAFA] leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-xs font-mono text-[#A1A1AA] truncate">
                          /products/{item.slug}
                        </p>

                        <p className="text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                        <div className="flex items-baseline gap-2 font-mono tabular-nums">
                          <span className="text-base font-semibold text-[#FAFAFA]">
                            ${item.price.toFixed(2)}
                          </span>
                          {item.regularPrice !== undefined &&
                            item.regularPrice > item.price && (
                              <span className="text-xs text-[#F59E0B] line-through">
                                ${item.regularPrice.toFixed(2)}
                              </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditStart(item)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors cursor-pointer"
                          >
                            <LuPencil className="w-3.5 h-3.5 text-[#10B981]" />
                            <span>Edit</span>
                          </button>

                          {isConfirming ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isDeleting}
                                onClick={() => handleDelete(item)}
                                className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                              >
                                {isDeleting ? "..." : "Confirm"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-xs text-[#A1A1AA] transition-colors cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090B] hover:bg-rose-950/40 border border-[#27272A] hover:border-rose-500/40 text-xs font-medium text-[#A1A1AA] hover:text-rose-300 transition-colors cursor-pointer"
                            >
                              <LuTrash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
