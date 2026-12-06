"use client";

import { useState } from "react";

interface PromptSnippetBoxProps {
  snippet: string;
}

export default function PromptSnippetBox({ snippet }: PromptSnippetBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl bg-[#09090B] border border-[#27272A] p-3 space-y-2.5">
      <p className="font-mono text-xs text-[#A1A1AA] leading-5 line-clamp-2">
        {snippet}
      </p>
      <div className="flex items-center justify-between pt-2 border-t border-[#27272A]">
        <span className="font-mono text-xs text-[#A1A1AA]/70">
          sample.prompt
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="font-mono text-xs font-medium text-[#10B981] hover:text-[#34D399] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#10B981] rounded px-1.5 py-0.5"
        >
          {copied ? "Copied" : "Copy Sample"}
        </button>
      </div>
    </div>
  );
}

