"use client";

import { useState } from "react";
import Link from "next/link";

interface TabCode {
  filename: string;
  language: string;
  runtime: string;
  code: string;
}

const TABS: TabCode[] = [
  {
    filename: "audio-detach.ts",
    language: "typescript",
    runtime: "Web Audio API",
    code: `// Client-side in-memory audio detachment (0 KB uploaded)
export async function detachAudioToWav(file: File): Promise<Blob> {
  const buffer = await file.arrayBuffer();
  const audioCtx = new AudioContext();
  const decoded = await audioCtx.decodeAudioData(buffer);

  const pcmWav = encodePcm16Wav(decoded);
  await audioCtx.close();
  return new Blob([pcmWav], { type: "audio/wav" });
}`,
  },
  {
    filename: "prompt.json",
    language: "json",
    runtime: "Prompt Schema v2.4",
    code: `{
  "role": "Staff Frontend Architect",
  "target": "Next.js 15 App Router + TypeScript 5.8",
  "constraints": {
    "server_first": true,
    "client_leaf_only": true,
    "design_tokens": ["#09090B", "#18181B", "#10B981"]
  },
  "outputs": [
    "Typed data loader without client waterfalls",
    "WCAG 2.2 AA accessible interactive controls",
    "Zero-layout-shift responsive grid"
  ]
}`,
  },
  {
    filename: "patterns.ts",
    language: "typescript",
    runtime: "Strict TS 5.8",
    code: `// Deterministic async concurrency limiter for Node & Browser
export async function mapWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  worker: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;

  async function runThread(): Promise<void> {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, runThread)
  );
  return results;
}`,
  },
];

export default function Hero() {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeTab = TABS[activeTabIdx];
  const lines = activeTab.code.split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative bg-[#09090B] border-b border-[#27272A] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* LEFT COLUMN: GROUNDED ARCHITECTURAL HEADLINE & CTAS */}
        <div className="lg:col-span-6 space-y-6 text-left">
          <p className="font-mono text-xs text-[#10B981] tracking-normal">
            DEVASSETS // CLIENT-SIDE UTILITIES &amp; ENGINEERING ASSETS
          </p>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#FAFAFA] leading-[1.08] max-w-[680px] text-balance">
            Developer Utilities, AI Prompts &amp; Architecture Guides
          </h1>

          <p className="text-base text-[#A1A1AA] leading-relaxed max-w-[600px] text-pretty">
            Private browser-based file tools, structured AI prompt libraries, and production-tested JavaScript &amp; React manuals. Built for engineers who value speed and local privacy.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/tools"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-sm font-semibold transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              <span>Explore Tools</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>

            <Link
              href="/guides"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#18181B] hover:bg-[#27272A] active:scale-[0.98] text-[#FAFAFA] border border-[#27272A] text-sm font-medium transition-[background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              <span>Browse Guides</span>
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: REAL INTERACTIVE TABBED CODE TERMINAL */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#27272A] bg-[#18181B] overflow-hidden font-mono text-xs sm:text-sm">
            {/* Terminal Window Header Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-[#27272A] bg-[#09090B] px-4 py-3">
              <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
              </div>

              {/* Tabs */}
              <div
                role="tablist"
                aria-label="Code utility samples"
                className="flex items-center gap-1 overflow-x-auto no-scrollbar"
              >
                {TABS.map((tab, idx) => {
                  const isActive = activeTabIdx === idx;
                  return (
                    <button
                      key={tab.filename}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveTabIdx(idx);
                        setCopied(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#10B981] ${
                        isActive
                          ? "bg-[#18181B] text-[#FAFAFA] border border-[#27272A] font-medium"
                          : "text-[#A1A1AA] hover:text-[#FAFAFA] border border-transparent"
                      }`}
                    >
                      {tab.filename}
                    </button>
                  );
                })}
              </div>

              {/* Copy Button */}
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#18181B] hover:bg-[#27272A] border border-[#27272A] text-xs text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#10B981]"
                aria-label={`Copy ${activeTab.filename} snippet`}
              >
                {copied ? (
                  <span className="text-[#10B981] font-medium">Copied</span>
                ) : (
                  <span>Copy</span>
                )}
              </button>
            </div>

            {/* Code Editor Body with Tabular Line Numbers */}
            <div className="p-4 sm:p-5 overflow-x-auto bg-[#09090B]/60 text-[#FAFAFA] text-xs leading-6">
              <pre className="grid grid-cols-[auto_1fr] gap-x-4">
                <span
                  aria-hidden="true"
                  className="select-none text-right text-[#A1A1AA]/50 tabular-nums"
                >
                  {lines.map((_, i) => (
                    <span key={i} className="block">
                      {i + 1}
                    </span>
                  ))}
                </span>
                <code className="whitespace-pre text-[#FAFAFA]">
                  {lines.map((line, i) => (
                    <span
                      key={i}
                      className={`block ${
                        line.trimStart().startsWith("//")
                          ? "text-[#A1A1AA]"
                          : line.includes("export ") ||
                            line.includes("return ") ||
                            line.includes('"role"') ||
                            line.includes('"target"')
                          ? "text-[#10B981]"
                          : "text-[#FAFAFA]"
                      }`}
                    >
                      {line || " "}
                    </span>
                  ))}
                </code>
              </pre>
            </div>

            {/* Terminal Status Bar */}
            <div className="border-t border-[#27272A] bg-[#09090B] px-4 py-2.5 flex items-center justify-between text-xs text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                <span className="text-[#FAFAFA]">{activeTab.runtime}</span>
              </div>
              <span>UTF-8 &middot; {activeTab.language}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
