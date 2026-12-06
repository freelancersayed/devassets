"use client";

import { LuCode, LuLock, LuShieldCheck, LuZap } from "react-icons/lu";
import {
  FadeInView,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionContainers";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Zero-Knowledge Client Privacy",
      description:
        "Files processed in our tools never leave your device memory. Conversions, audio extractions, and OCR run directly via client-side Web APIs with zero network telemetry.",
      badge: "In-Memory",
      icon: <LuLock className="w-5 h-5 text-[#10B981]" />,
    },
    {
      title: "Instant Deterministic Delivery",
      description:
        "Direct download access and license key verification provided immediately upon checkout. No delayed verification emails, waiting queues, or token throttles.",
      badge: "0ms Queue",
      icon: <LuZap className="w-5 h-5 text-[#10B981]" />,
    },
    {
      title: "Production-Tested TypeScript Standards",
      description:
        "Every code pattern and architecture toolkit is written in strict TypeScript 5.8+, tested against modern Web Vitals, and designed to drop cleanly into production repositories.",
      badge: "Type-Safe",
      icon: <LuCode className="w-5 h-5 text-[#10B981]" />,
    },
    {
      title: "14-Day Buyer Protection & Direct Support",
      description:
        "Clear, transparent refund terms covering corrupted downloads or technical defects, backed by responsive engineering support directly from the maintainer.",
      badge: "Commercial Grant",
      icon: <LuShieldCheck className="w-5 h-5 text-[#10B981]" />,
    },
  ];

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-20 sm:py-24 bg-[#09090B] border-b border-[#27272A] scroll-mt-20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <FadeInView y={16} className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#18181B] px-3 py-1 text-xs font-mono text-[#10B981]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
            <span>engineering standards</span>
          </div>

          <h2
            id="features-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#FAFAFA] leading-tight"
          >
            Built on Core Engineering Principles
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
            Everything we build is engineered with strict attention to client-side privacy, deterministic execution, and clean developer ergonomics.
          </p>
        </FadeInView>

        {/* 4 FEATURE CARDS */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((feature, i) => (
            <StaggerItem key={i} className="h-full">
              <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 sm:p-7 flex flex-col justify-between h-full shadow-xs hover:border-[#10B981]/50 transition-all duration-200">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[#09090B] border border-[#27272A] flex items-center justify-center shadow-xs">
                      {feature.icon}
                    </div>
                    <span className="font-mono text-[11px] text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/20">
                      {feature.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-[#FAFAFA] tracking-[-0.015em]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
