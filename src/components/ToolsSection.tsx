"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { LuFileText, LuImage, LuMusic, LuScanText } from "react-icons/lu";
import { toolsData, type ToolItem } from "@/data/catalog";

interface ToolMeta {
  io: string;
  engine: string;
  speed: string;
  category: "documents" | "audio" | "images";
  categoryLabel: string;
}

const TOOL_SPECS: Record<string, ToolMeta> = {
  "pdf-to-word": {
    io: ".PDF → .DOCX / .TXT",
    engine: "PDF.js + Docx Engine",
    speed: "< 20ms init",
    category: "documents",
    categoryLabel: "Documents & OCR",
  },
  "image-to-text": {
    io: "IMG → TXT (WASM)",
    engine: "Tesseract WASM",
    speed: "Multi-threaded",
    category: "documents",
    categoryLabel: "Documents & OCR",
  },
  "video-to-audio": {
    io: "MP4/WEBM → .WAV",
    engine: "Native Web Audio API",
    speed: "Real-time buffer",
    category: "audio",
    categoryLabel: "Audio & Media",
  },
  "image-studio": {
    io: "PNG ⇄ WEBP ⇄ JPG",
    engine: "Canvas 2D Offscreen",
    speed: "< 10ms buffer",
    category: "images",
    categoryLabel: "Image Processing",
  },
};

const FILTER_TABS = [
  { id: "all", label: "All Tools" },
  { id: "documents", label: "Documents & OCR" },
  { id: "audio", label: "Audio & Media" },
  { id: "images", label: "Image Processing" },
] as const;

function ToolIcon({ iconName }: { iconName: ToolItem["icon"] }) {
  const sharedProps = {
    className: "w-4 h-4 text-[#10B981]",
    "aria-hidden": true as const,
  };

  switch (iconName) {
    case "FileText":
      return <LuFileText {...sharedProps} />;
    case "ScanText":
      return <LuScanText {...sharedProps} />;
    case "Music":
      return <LuMusic {...sharedProps} />;
    case "Image":
      return <LuImage {...sharedProps} />;
  }
}

export default function ToolsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return toolsData.filter((tool) => {
      const meta = TOOL_SPECS[tool.slug];
      const matchesCat =
        activeFilter === "all" || meta?.category === activeFilter;
      const matchesQuery =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        tool.desc.toLowerCase().includes(q) ||
        meta?.io.toLowerCase().includes(q) ||
        meta?.engine.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <section className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-xl bg-[#18181B] border border-[#27272A] w-fit max-w-full">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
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
          <label htmlFor="tools-search" className="sr-only">
            Search browser utilities
          </label>
          <input
            id="tools-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools or formats"
            className="w-full rounded-xl bg-[#18181B] border border-[#27272A] focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/40 px-4 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/60 outline-none transition-colors"
          />
        </div>
      </div>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTools.map((tool) => {
            const spec = TOOL_SPECS[tool.slug] || {
              io: "LOCAL EXECUTION",
              engine: "Client API",
              speed: "< 10ms",
              category: "documents",
              categoryLabel: "Browser Tool",
            };

            return (
              <article
                key={tool.id}
                className="rounded-2xl border border-[#27272A] hover:border-[#10B981]/50 bg-[#18181B] p-6 flex flex-col justify-between gap-6 transition-colors duration-150"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#09090B] border border-[#27272A] flex items-center justify-center">
                        <ToolIcon iconName={tool.icon} />
                      </div>
                      <span className="font-mono text-xs text-[#10B981] bg-[#09090B] border border-[#27272A] px-2.5 py-1 rounded-lg">
                        {spec.io}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      <span>0 KB Upload</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                      {tool.title}
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#27272A] space-y-1.5 font-mono text-xs text-[#A1A1AA]">
                    <div className="flex items-center justify-between">
                      <span>Engine</span>
                      <span className="text-[#FAFAFA]">{spec.engine}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Throughput</span>
                      <span className="text-[#FAFAFA]">{spec.speed}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Execution</span>
                      <span className="text-[#10B981]">100% Client-Side</span>
                    </div>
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
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-10 text-center space-y-3">
          <p className="text-sm font-medium text-[#FAFAFA]">
            No browser utilities match your filter
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter("all");
              setQuery("");
            }}
            className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#09090B] text-xs font-semibold transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Pro Utility Suite Card */}
      <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="text-[#F59E0B] bg-[#09090B] border border-[#27272A] px-2.5 py-1 rounded-lg">
              CLI + Desktop Suite &middot; $39
            </span>
            <span className="text-[#A1A1AA]">
              macOS, Windows &amp; Linux
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
            DevAssets Pro Utility Suite (Commercial License)
          </h2>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">
            Offline native batch runners, automated CLI shell pipelines, unminified TypeScript engine source code, and multi-client commercial redistribution rights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/tools/pro-utility-suite"
            className="px-5 py-3 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#09090B] text-xs font-semibold transition-colors"
          >
            Pro Workbench &rarr;
          </Link>
          <Link
            href="/products/pro-utility-suite"
            className="px-5 py-3 rounded-xl bg-[#09090B] hover:bg-[#27272A] border border-[#27272A] text-[#FAFAFA] text-xs font-medium transition-colors"
          >
            View License Specs
          </Link>
        </div>
      </div>
    </section>
  );
}
