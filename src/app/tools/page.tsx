import type { Metadata } from "next";
import ToolsSection from "@/components/ToolsSection";

export const metadata: Metadata = {
  title: "Browser Utilities — Client-Side Developer Tools",
  description:
    "Free in-browser developer utilities for PDF to DOCX conversion, WebAssembly OCR text extraction, video-to-WAV audio detachment, and image compression.",
  alternates: {
    canonical: "https://devassets.online/tools",
  },
  openGraph: {
    title: "Browser Utilities | DevAssets",
    description:
      "Private, zero-upload client-side browser utilities for PDF conversion, OCR extraction, audio detachment, and image compression.",
    url: "https://devassets.online/tools",
    type: "website",
  },
};

export default function ToolsCatalogPage() {
  return (
    <div className="min-h-screen bg-[#09090B] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="font-mono text-xs text-[#10B981]">
            01 / Browser Utilities
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#FAFAFA] leading-tight">
            Client-Side Developer Tools
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl text-pretty">
            Execute file conversions, OCR scanning, audio extraction, and image compression directly inside browser memory with zero server uploads.
          </p>
        </header>

        <ToolsSection />
      </div>
    </div>
  );
}
