import type { Metadata } from "next";
import React from "react";
import { Clock3, MessageCircle, CalendarDays } from "lucide-react";
import { DualEnquirySection } from "@/components/DualEnquirySection";
import { FourPointStar } from "@/components/RuhvionMark";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/ruhvion-data";

export const metadata: Metadata = {
  title: "Global Enquiry Desk",
  description:
    "Contact RUHVION via WhatsApp Direct Desk or Direct Mail Brief for Holdings, SaaS & AI Automation, or Media, SEO & AEO.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-paper pt-12 pb-8 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-6">
          <Reveal immediate y={24} duration={0.56} className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-brass">
              <FourPointStar className="w-2.5 h-2.5" />
              <span>Global Enquiry Desk</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl text-ink leading-[1.06] tracking-tight">
              Direct lines to every division.
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Every enquiry is routed directly to the relevant division lead—no
              automated ticket queues or generic sales scripts.
            </p>
          </Reveal>

          <StaggerGroup immediate delayChildren={0.16} stagger={0.1} className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-4">
            <StaggerItem y={22} duration={0.52}>
              <div className="interactive-card h-full rounded-xl border hairline-border bg-gallery p-5">
                <span className="mb-4 inline-flex rounded-full bg-parchment p-2.5 text-brass"><Clock3 className="h-4 w-4" aria-hidden="true" /></span>
                <p className="text-xs font-mono text-ink-muted">Response SLA</p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {SITE_CONFIG.responseSla}
                </p>
              </div>
            </StaggerItem>
            <StaggerItem y={22} duration={0.52}>
              <div className="interactive-card h-full rounded-xl border hairline-border bg-gallery p-5">
                <span className="mb-4 inline-flex rounded-full bg-parchment p-2.5 text-whatsapp"><MessageCircle className="h-4 w-4" aria-hidden="true" /></span>
                <p className="text-xs font-mono text-ink-muted">WhatsApp Direct Desk</p>
                <a href={getWhatsAppUrl("Hello RUHVION, I have a general enquiry.")} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm font-medium text-ink transition-colors duration-200 hover:text-whatsapp">+971 56 658 2382</a>
              </div>
            </StaggerItem>
            <StaggerItem y={22} duration={0.52}>
              <div className="interactive-card h-full rounded-xl border hairline-border bg-gallery p-5">
                <span className="mb-4 inline-flex rounded-full bg-parchment p-2.5 text-brass"><CalendarDays className="h-4 w-4" aria-hidden="true" /></span>
                <p className="text-xs font-mono text-ink-muted">Operating Hours</p>
                <p className="mt-1 text-sm font-medium text-ink">
                  Monday – Saturday, 09:00 – 19:00 IST
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <DualEnquirySection defaultDivision="holdings" sourcePage="/contact" />
    </>
  );
}
