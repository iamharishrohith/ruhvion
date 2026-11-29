import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SplashGate } from "@/components/SplashGate";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

const redHatText = Red_Hat_Text({
  variable: "--font-red-hat-text",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "RUHVION | Holdings, SaaS & AI Automation, Growth & AEO",
    template: "%s | RUHVION",
  },
  description:
    "Redefining Utility through Human-Centric Vision, Intelligence & Operational Networks. Three divisions: Ruhvion Holdings, SaaS, AI & Automation, and Media, Marketing, SEO & AEO.",
  keywords: [
    "RUHVION",
    "Ruhvion Holdings",
    "SaaS engineering",
    "AI automation",
    "Answer Engine Optimization",
    "AEO",
    "GEO",
    "SEO",
    "LLMO",
    "operational networks",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: "RUHVION",
    title: "RUHVION | Holdings, SaaS & AI Automation, Growth & AEO",
    description:
      "Redefining Utility through Human-Centric Vision, Intelligence & Operational Networks.",
    images: [
      {
        url: "/images/ruhvion-logo.jpg",
        width: 1024,
        height: 768,
        alt: "RUHVION Calligraphic Emblem and Wordmark",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RUHVION",
    description:
      "Redefining Utility through Human-Centric Vision, Intelligence & Operational Networks.",
    images: ["/images/ruhvion-logo.jpg"],
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${redHatText.variable} ${redHatDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink selection:bg-brass/15 selection:text-ink">
        <SplashGate />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
