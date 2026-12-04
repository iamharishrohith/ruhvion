import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { WorkLedgerClient } from "@/components/WorkLedgerClient";
import { DualEnquirySection } from "@/components/DualEnquirySection";
import { FourPointStar } from "@/components/RuhvionMark";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

export const metadata: Metadata = {
  title: "Selected Work & Case Studies",
  description:
    "Verified operational outcomes across Ruhvion Holdings, SaaS & AI Automation, and Media, SEO & AEO engagements.",
  alternates: { canonical: `${SITE_CONFIG.url}/work` },
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-paper pt-12 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:items-center md:gap-8 lg:gap-14">
          <Reveal immediate y={24} duration={0.56} className="space-y-4 md:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-brass">
              <FourPointStar className="w-2.5 h-2.5" />
              <span>Selected Work</span>
            </div>
            <h1 className="font-serif text-4xl leading-[1.06] tracking-tight text-ink sm:text-6xl md:text-5xl lg:text-6xl">
              Operational outcomes, recorded.
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              A structured ledger of engagements across venture governance,
              custom software systems, and search authority.
            </p>
          </Reveal>

          <Reveal immediate delay={0.14} y={24} duration={0.58} className="md:col-span-5">
            <figure className="grid aspect-[1.45] grid-cols-[1.2fr_0.8fr] grid-rows-2 gap-2 overflow-hidden rounded-2xl bg-parchment p-2 md:aspect-[0.9] md:grid-cols-2 md:grid-rows-[1fr_0.8fr]">
              <div className="relative row-span-2 overflow-hidden rounded-xl md:col-span-2 md:row-span-1">
                <Image src="/images/saas-ai-card.svg" alt="Software platform workflow with connected automation steps" fill priority sizes="(max-width: 768px) 100vw, 40vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.03]" />
              </div>
              <div className="relative overflow-hidden rounded-xl">
                <Image src="/images/venture-portfolio.jpg" alt="Financial screens and printed performance charts" fill sizes="(max-width: 768px) 45vw, 20vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.04]" />
              </div>
              <div className="relative overflow-hidden rounded-xl">
                <Image src="/images/digital-analytics.jpg" alt="Digital marketing analytics on a laptop screen" fill sizes="(max-width: 768px) 45vw, 20vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.04]" />
              </div>
              <figcaption className="sr-only">Selected work across Holdings, Systems, and Growth.</figcaption>
            </figure>
          </Reveal>

          <div className="md:col-span-12"><WorkLedgerClient /></div>
        </div>
      </section>

      <DualEnquirySection defaultDivision="systems" sourcePage="/work" />
    </>
  );
}
