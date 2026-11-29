import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Cpu, ChartNoAxesColumnIncreasing, Mail } from "lucide-react";
import { DualEnquirySection } from "@/components/DualEnquirySection";
import { FourPointStar } from "@/components/RuhvionMark";
import { ACRONYM_DOCTRINE, DIVISIONS, SITE_CONFIG } from "@/lib/ruhvion-data";

export const metadata: Metadata = {
  title: "About & Operating Doctrine",
  description:
    "How RUHVION unites Ruhvion Holdings, SaaS & AI Automation, and Media, Marketing, SEO & AEO under one operational network.",
  alternates: { canonical: `${SITE_CONFIG.url}/about` },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-paper pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-12 lg:gap-14">
          <div className="space-y-5 md:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-brass">
              <FourPointStar className="w-2.5 h-2.5" />
              <span>About RUHVION</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl text-ink leading-[1.06] tracking-tight">
              Built as an integrated operating network.
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              {SITE_CONFIG.tagline} Instead of separating capital stewardship,
              software engineering, and market distribution into disconnected
              vendors, RUHVION houses all three disciplines under one roof.
            </p>
          </div>
          <figure className="relative order-first min-h-[220px] overflow-hidden rounded-2xl bg-parchment sm:min-h-[300px] md:order-last md:col-span-5 md:min-h-[360px] lg:min-h-[480px]">
            <Image src="/images/venture-portfolio.jpg" alt="Performance charts and market dashboards supporting portfolio strategy" fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
            <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-white/85 px-3 py-1.5 text-xs font-medium text-ink backdrop-blur-sm">Shared strategy. Measurable operating outcomes.</figcaption>
          </figure>
        </div>
      </section>

      <section className="border-t hairline-border bg-gallery py-10 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-xs font-mono text-ink-muted">Direct email</p>
            <p className="mt-1 text-base text-ink-secondary">For general and partnership enquiries</p>
          </div>
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-ink hover:text-brass">
            <Mail className="h-4 w-4" aria-hidden="true" />
            {SITE_CONFIG.contactEmail}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* R U H V I ON Breakdown Grid */}
      <section className="border-t hairline-border bg-gallery py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-8">
          <div>
            <p className="text-xs font-mono text-ink-muted">The Name</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-normal text-ink">
              The R · U · H · V · I · ON Doctrine
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACRONYM_DOCTRINE.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border hairline-border bg-paper p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-ink">
                    {item.code}
                  </span>
                  <span className="font-mono text-xs text-brass">
                    {item.division}
                  </span>
                </div>
                <h3 className="text-base font-medium text-ink">{item.word}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Group Structure */}
      <section className="border-t hairline-border bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-8">
          <div>
            <p className="text-xs font-mono text-ink-muted">Group Structure</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-normal text-ink">
              How the three divisions reinforce each other
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIVISIONS.map((div) => {
              const Icon = div.id === "holdings" ? Building2 : div.id === "systems" ? Cpu : ChartNoAxesColumnIncreasing;
              return (
              <Link
                key={div.id}
                href={div.slug}
                className="tactile-press group rounded-2xl border hairline-border bg-gallery p-6 flex flex-col justify-between hover:border-ink/40"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-brass">{div.index}</span>
                    <span className="rounded-full border hairline-border bg-paper p-2.5 text-ink"><Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" /></span>
                  </div>
                  <h3 className="text-lg font-medium text-ink">{div.name}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {div.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-mono text-ink">
                  Open Division
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      <DualEnquirySection
        defaultDivision="holdings"
        sourcePage="/about"
        showEmailEnquiry
      />
    </>
  );
}
