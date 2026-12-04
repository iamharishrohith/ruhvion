import type { Metadata } from "next";
import React from "react";
import {
  ServiceGateway,
  type DivisionCardOverride,
} from "@/components/ServiceGateway";
import { DualEnquirySection } from "@/components/DualEnquirySection";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG, type DivisionId } from "@/lib/ruhvion-data";

export const metadata: Metadata = {
  title: "Services — Select a Division",
  description:
    "Explore RUHVION's three core divisions: Ruhvion Holdings, SaaS, AI & Automation, and Media, Marketing, SEO & AEO.",
  alternates: { canonical: `${SITE_CONFIG.url}/services` },
};

const SERVICES_CARD_OVERRIDES: Partial<Record<DivisionId, DivisionCardOverride>> = {
  holdings: {
    eyebrow: "GROUP STRATEGY · CORPORATE GOVERNANCE · BUSINESS DEVELOPMENT",
    title: "Ruhvion Holdings",
    summary:
      "Ruhvion Holdings provides strategic direction and corporate coordination across RUHVION, supporting business development, governance frameworks and long-term organisational priorities.",
  },
  systems: {
    eyebrow:
      "SOFTWARE ENGINEERING · AI SYSTEMS · AUTOMATION · SEO · AEO · GEO · AIO · SXO · LLMO",
    title: "SaaS, AI & Automation",
    summary:
      "We design and develop scalable software platforms, intelligent AI-driven solutions and workflow automation systems that streamline operations and support business efficiency.",
  },
  growth: {
    eyebrow: "SOCIAL MEDIA · DIGITAL CAMPAIGNS · BRAND PROMOTION",
    title: "Media & Marketing",
    summary:
      "We develop strategic media and marketing initiatives through social media management, targeted advertising and promotional campaigns to strengthen brand presence and audience engagement.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-paper">
        <div className="mx-auto grid min-h-[44svh] max-w-7xl items-end gap-8 px-5 pb-12 pt-16 sm:px-8 sm:pb-16 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate y={26} duration={0.58} className="lg:col-span-8">
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] text-ink sm:text-7xl">
              Find the right team.
            </h1>
          </Reveal>
          <Reveal immediate delay={0.12} y={20} duration={0.55} className="lg:col-span-4 lg:pb-1">
            <p className="max-w-md text-lg leading-relaxed text-ink-secondary sm:text-xl">
              Choose between venture stewardship, software and automation, or
              digital growth.
            </p>
          </Reveal>
        </div>
      </section>

      <ServiceGateway cardOverrides={SERVICES_CARD_OVERRIDES} />

      <DualEnquirySection defaultDivision="holdings" sourcePage="/services" />
    </>
  );
}
