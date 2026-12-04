import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SplashGate } from "@/components/SplashGate";
import {
  RuhvionMotionProvider,
  PageTransition,
} from "@/components/MotionPrimitives";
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
    default: "RUHVION | Venture Stewardship, Software & Digital Growth",
    template: "%s | RUHVION",
  },
  description:
    "RUHVION brings venture stewardship, SaaS and AI automation, and digital growth together, with search and AI discovery services for ambitious teams.",
  applicationName: "RUHVION",
  creator: "RUHVION",
  publisher: "RUHVION",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: "RUHVION",
    title: "RUHVION | Venture Stewardship, Software & Digital Growth",
    description:
      "Venture stewardship, SaaS and AI automation, and digital growth services from RUHVION.",
    images: [
      {
        url: "/images/ruhvion-og.png",
        width: 1200,
        height: 630,
        alt: "RUHVION logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RUHVION",
    description:
      "Venture stewardship, SaaS and AI automation, and digital growth services from RUHVION.",
    images: ["/images/ruhvion-og.png"],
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
        <RuhvionMotionProvider>
          <SplashGate />
          <SiteHeader />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </RuhvionMotionProvider>
      </body>
    </html>
  );
}
