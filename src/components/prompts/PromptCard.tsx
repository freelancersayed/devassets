"use client";

import { useState } from "react";
import Link from "next/link";
import { LuEllipsisVertical, LuEye, LuHeart } from "react-icons/lu";
import { Prompt } from "@/types/prompt";

interface PromptCardProps {
  prompt: Prompt;
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return num.toString();
}

export default function PromptCard({ prompt }: PromptCardProps) {
  const [imgError, setImgError] = useState(false);

  // Fallback visual SVG if image fails
  const fallbackSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="%2318181B"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23A1A1AA" font-family="monospace" font-size="20">${encodeURIComponent(prompt.title)}</text></svg>`;

  const isFree = prompt.price === 0;

  return (
    <Link
      href={`/prompts/${prompt.slug}`}
      className="group flex flex-col rounded-2xl bg-[#18181B] border border-[#27272A] hover:border-[#10B981]/50 transition-colors duration-150 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
    >
      {/* 1. Card Media Thumbnail */}
      <div className="relative w-full aspect-[16/10] bg-[#09090B] overflow-hidden border-b border-[#27272A]">
        <img
          src={imgError ? fallbackSvg : prompt.image}
          alt={prompt.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-opacity duration-200"
        />

        {/* Top-Left Pricing Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`px-2.5 py-0.5 rounded-lg text-xs font-mono font-semibold tabular-nums border ${
              isFree
                ? "bg-[#09090B]/90 text-[#10B981] border-[#10B981]/30"
                : "bg-[#09090B]/90 text-[#F59E0B] border-[#F59E0B]/30"
            }`}
          >
            {isFree ? "Free" : `${prompt.currency || "$"}${prompt.price.toFixed(2)}`}
          </span>
        </div>
      </div>

      {/* 2. Content Section */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Title Row */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-bold text-sm sm:text-base text-[#FAFAFA] group-hover:text-[#10B981] transition-colors line-clamp-1 tracking-tight">
              {prompt.title}
            </h3>
            <span className="text-[#71717A] group-hover:text-[#A1A1AA] shrink-0 mt-0.5">
              <LuEllipsisVertical className="w-4 h-4" />
            </span>
          </div>

          {/* Short Description */}
          <p className="text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
            {prompt.description}
          </p>
        </div>

        {/* 3. Footer Stats & Category Meta */}
        <div className="pt-3 border-t border-[#27272A] flex items-center justify-between gap-2 text-xs">
          {/* Category Pill */}
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20 truncate max-w-[120px]">
            {prompt.category}
          </span>

          {/* Engagement Counters: Likes & Views */}
          <div className="flex items-center gap-3 text-[#A1A1AA] font-mono text-[11px] shrink-0">
            {/* Heart / Likes */}
            <span className="flex items-center gap-1 hover:text-rose-400 transition-colors">
              <LuHeart className="w-3.5 h-3.5 text-[#71717A] group-hover:text-rose-400" />
              <span>{formatNumber(prompt.likesCount || 120)}</span>
            </span>

            {/* Eye / Views */}
            <span className="flex items-center gap-1">
              <LuEye className="w-3.5 h-3.5 text-[#71717A]" />
              <span>{formatNumber(prompt.viewCount || 1000)}</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
