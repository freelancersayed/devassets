import type { Metadata } from "next";
import Script from "next/script";
import dynamic from "next/dynamic";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Dynamic import for client components to reduce initial SSR payload
const AiChatWidget = dynamic(() => import("@/components/AiChatWidget"));

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
  preload: true,
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devassets.online"),
  title: {
    default:
      "DevAssets — Production-Ready Code Templates, Architecture Kits & Developer Guides",
    template: "%s | DevAssets",
  },
  description:
    "Accelerate your engineering workflow with production-ready JavaScript and React starter kits, reusable code patterns, technical SEO auditing tools, and comprehensive implementation manuals.",
  keywords: [
    "javascript patterns toolkit",
    "react enterprise starter kit",
    "technical seo toolkit",
    "code templates",
    "developer guides",
    "devassets",
  ],
  authors: [{ name: "DevAssets (Operated by Md Sayed)" }],
  publisher: "DevAssets",
  applicationName: "DevAssets",
  formatDetection: { telephone: false },
  openGraph: {
    siteName: "DevAssets",
    type: "website",
    title:
      "DevAssets — Production-Ready Code Templates, Architecture Kits & Developer Guides",
    description:
      "Accelerate your engineering workflow with production-ready JavaScript and React starter kits, reusable code patterns, technical SEO auditing tools, and comprehensive implementation manuals.",
    url: "https://devassets.online/",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DevAssets — Production-Ready Code Kits & Developer Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@devassets",
    creator: "@devassets",
    title:
      "DevAssets — Production-Ready Code Templates & Developer Guides",
    description:
      "Accelerate your engineering workflow with production-ready JavaScript and React starter kits, technical SEO auditing tools, and implementation manuals.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://devassets.online/",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  manifest: "/site.webmanifest",
  other: {
    "theme-color": "#09090B",
    "color-scheme": "dark",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://d1f8f9xcsvx3ha.cloudfront.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://d1f8f9xcsvx3ha.cloudfront.net" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://devassets.online/#organization",
                  name: "DevAssets (Operated by Md Sayed)",
                  url: "https://devassets.online/",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://devassets.online/logo.png",
                    caption: "DevAssets Logo",
                  },
                  email: "support@devassets.online",
                  contactPoint: [
                    {
                      "@type": "ContactPoint",
                      email: "support@devassets.online",
                      contactType: "customer support",
                      availableLanguage: ["English", "Bengali"],
                    },
                  ],
                  sameAs: [
                    "https://www.facebook.com/groups/1110390561349873",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Satkhira",
                    postalCode: "9450",
                    addressRegion: "Khulna",
                    addressCountry: "BD",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://devassets.online/#website",
                  url: "https://devassets.online/",
                  name: "DevAssets",
                  description:
                    "Production-Ready Code Templates, Architecture Kits & Developer Guides",
                  publisher: {
                    "@id": "https://devassets.online/#organization",
                  },
                  inLanguage: "en-US",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased font-sans bg-[#09090B] text-[#A1A1AA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#10B981] focus:text-[#09090B] focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main id="main-content" className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
        <AiChatWidget />
        <Script
          id="fsc-api"
          src="https://d1f8f9xcsvx3ha.cloudfront.net/sbl/0.8.5/fastspring-builder.min.js"
          type="text/javascript"
          data-storefront={
            process.env.NEXT_PUBLIC_FASTSPRING_STOREFRONT ||
            "devassets.test.onfastspring.com/popup-devassets"
          }
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
