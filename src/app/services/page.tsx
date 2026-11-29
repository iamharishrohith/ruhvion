import type { Metadata } from "next";
import React from "react";
import { ServiceGateway } from "@/components/ServiceGateway";
import { DualEnquirySection } from "@/components/DualEnquirySection";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

export const metadata: Metadata = {
  title: "Services — Select a Division",
  description:
    "Explore RUHVION's three core divisions: Ruhvion Holdings, SaaS, AI & Automation, and Media, Marketing, SEO & AEO.",
  alternates: { canonical: `${SITE_CONFIG.url}/services` },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-paper">
        <div className="mx-auto grid min-h-[44svh] max-w-7xl items-end gap-8 px-5 pb-12 pt-16 sm:px-8 sm:pb-16 lg:grid-cols-12 lg:gap-12">
          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] text-ink sm:text-7xl lg:col-span-8">
            Find the right team.
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-ink-secondary sm:text-xl lg:col-span-4 lg:pb-1">
            Choose between venture stewardship, software and automation, or
            digital growth.
          </p>
        </div>
      </section>

      <ServiceGateway />

      <DualEnquirySection defaultDivision="holdings" sourcePage="/services" />
    </>
  );
}
