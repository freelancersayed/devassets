"use client";

import { LuFilter } from "react-icons/lu";

interface PromptCategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  showFiltersModal?: boolean;
  onToggleFilters?: () => void;
}

export default function PromptCategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
  onToggleFilters,
}: PromptCategoryFilterProps) {
  return (
    <div className="w-full flex items-center justify-between gap-3 overflow-x-auto no-scrollbar py-1">
      {/* Category Pills Row */}
      <div className="flex items-center gap-2 shrink-0">
        {categories.map((category) => {
          const isAll = category === "All Prompts" || category === "All";
          const isActive =
            (isAll && (activeCategory === "All" || activeCategory === "All Prompts" || !activeCategory)) ||
            activeCategory.toLowerCase() === category.toLowerCase();

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(isAll ? "All" : category)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                isActive
                  ? "bg-[#10B981] text-[#09090B] font-semibold"
                  : "bg-[#18181B] hover:bg-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA] border border-[#27272A]"
              }`}
            >
              {isAll ? "All" : category}
            </button>
          );
        })}
      </div>

      {/* Right Filters Dropdown / Button (matching reference image) */}
      {onToggleFilters && (
        <button
          type="button"
          onClick={onToggleFilters}
          className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[#18181B] hover:bg-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA] border border-[#27272A] hover:border-[#3F3F46] transition-colors cursor-pointer"
        >
          <LuFilter className="w-4 h-4 text-[#A1A1AA]" />
          <span>Filters</span>
        </button>
      )}
    </div>
  );
}
