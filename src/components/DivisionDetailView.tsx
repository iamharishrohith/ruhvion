import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import { getWhatsAppUrl, type DivisionDetail } from "@/lib/ruhvion-data";
import { buildDivisionJsonLd } from "@/lib/seo";
import { FaqAccordion } from "./FaqAccordion";
import { DualEnquirySection } from "./DualEnquirySection";

export function DivisionDetailView({ division }: { division: DivisionDetail }) {
  const jsonLd = buildDivisionJsonLd(division);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-paper pb-20 pt-8 sm:pb-28 sm:pt-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-16">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
              All divisions
            </Link>
            <p className="text-sm font-medium text-brass">{division.name}</p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-end md:gap-8 lg:gap-16">
            <div className="space-y-7 md:col-span-7">
              <p className="max-w-2xl text-base font-medium text-ink-muted sm:text-lg">
                {division.subtitle}
              </p>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] text-ink sm:text-6xl md:text-5xl lg:text-7xl">
                {division.headline}
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
                {division.directAnswer}
              </p>

              <ul className="max-w-2xl divide-y hairline-border border-y hairline-border">
                {division.deliverables.map((item) => (
                  <li key={item} className="py-3.5 text-base leading-relaxed text-ink">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(`Hello RUHVION, I would like to enquire about ${division.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-medium text-gallery transition-opacity hover:opacity-90"
                >
                  Enquire for {division.shortTitle}
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <a
                  href="#scope-matrix"
                  className="inline-flex min-h-12 items-center px-2 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  Inspect Scope
                </a>
              </div>
            </div>

            <aside className="space-y-5 md:col-span-5">
              <figure className="relative aspect-[1.3] overflow-hidden rounded-2xl bg-parchment">
                <Image src={division.image} alt={division.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-white/85 px-3 py-1.5 text-xs font-medium text-ink backdrop-blur-sm">{division.index} / RUHVION</span>
              </figure>
              <div className="rounded-2xl bg-parchment p-6 sm:p-7">
                <p className="text-sm font-medium text-brass">Our mandate</p>
                <p className="mt-3 text-2xl font-medium leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
                  {division.mandate}
                </p>
                <div className="mt-6 border-t hairline-border pt-4">
                  <p className="text-sm text-ink-muted">Engagement model</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{division.engagementModel}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="scope-matrix"
        className="bg-gallery py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl space-y-9 px-5 sm:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                What we deliver
              </h2>
            </div>
            <span className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {division.engagementModel}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b hairline-border text-sm font-medium text-ink-muted">
                  <th className="py-4 pr-5 font-medium">Capability</th>
                  <th className="py-4 px-5 font-medium">What’s included</th>
                  <th className="py-4 px-5 font-medium">Engagement</th>
                  <th className="py-4 pl-5 font-medium">Typical timing</th>
                </tr>
              </thead>
              <tbody className="divide-y hairline-border text-base">
                {division.scopeMatrix.map((row) => (
                  <tr key={row.capability}>
                    <td className="py-5 pr-5 font-medium text-ink whitespace-nowrap">
                      {row.capability}
                    </td>
                    <td className="py-5 px-5 text-ink-secondary">
                      {row.deliverable}
                    </td>
                    <td className="py-5 px-5 text-ink-muted whitespace-nowrap">
                      {row.engagement}
                    </td>
                    <td className="py-5 pl-5 text-ink-muted whitespace-nowrap tabular-nums">
                      {row.cadence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              How we work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              A clear path from first conversation to work in operation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-9 md:grid-cols-3">
            {division.methodology.map((m) => (
              <article key={m.step} className="border-t hairline-border pt-5">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                  {m.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                  {m.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gallery py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              Frequently asked about {division.name}
            </h2>
          </div>
          <FaqAccordion items={division.faqs} />
        </div>
      </section>

      {/* Dual Enquiry Pre-selected for this Division */}
      <DualEnquirySection
        defaultDivision={division.id}
        sourcePage={division.slug}
      />
    </>
  );
}
