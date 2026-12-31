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
import { ServiceIcon } from "./ServiceIcon";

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

      {division.focusSectors && division.focusSectors.length > 0 && (
        <section className="border-t hairline-border bg-paper py-16 sm:py-24">
          <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-brass">
                  Stewardship Mandate
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                  Priority sectors &amp; capital focus
                </h2>
              </div>
              <span className="max-w-sm text-sm leading-relaxed text-ink-muted">
                Long-horizon operating ventures backed by shared engineering and media rails.
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {division.focusSectors.map((sector) => (
                <article
                  key={sector.title}
                  className="rounded-2xl border hairline-border bg-white p-6 transition-shadow hover:shadow-[0_14px_40px_rgba(17,21,27,0.06)]"
                >
                  <span className="inline-flex rounded-full border hairline-border bg-parchment p-2.5 text-brass">
                    <ServiceIcon name={sector.icon} className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {sector.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="scope-matrix"
        className="bg-gallery py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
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

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {division.scopeMatrix.map((row) => (
              <article
                key={row.capability}
                className="group flex flex-col overflow-hidden rounded-2xl border hairline-border bg-white transition-shadow hover:shadow-[0_18px_50px_rgba(17,21,27,0.07)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-parchment">
                  <Image
                    src={row.image}
                    alt={`${row.capability} — ${division.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-white/60 bg-white/90 p-2 text-ink shadow-sm backdrop-blur-sm">
                    <ServiceIcon name={row.icon} className="h-4 w-4 text-brass" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                    {row.capability}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {row.deliverable}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t hairline-border pt-4 text-xs text-ink-muted">
                    <span>{row.engagement}</span>
                    <span className="font-medium text-ink tabular-nums">{row.cadence}</span>
                  </div>
                </div>
              </article>
            ))}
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

      {division.id === "holdings" && (
        <>
          <section className="border-t hairline-border bg-gallery py-20 sm:py-28">
            <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-brass">
                  Our Business Philosophy
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                  One Vision. Multiple Opportunities.
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    title: "Strategic Direction",
                    detail: "Establishing clear business objectives and long-term growth strategies.",
                    icon: "compass" as const,
                  },
                  {
                    title: "Operational Excellence",
                    detail: "Encouraging efficient management, accountability, and continuous improvement.",
                    icon: "shield" as const,
                  },
                  {
                    title: "Innovation & Development",
                    detail: "Recognising emerging opportunities, new technologies, and evolving markets.",
                    icon: "cpu" as const,
                  },
                  {
                    title: "Sustainable Value Creation",
                    detail: "Building responsible business relationships and long-term organisational value.",
                    icon: "landmark" as const,
                  },
                ].map((pillar) => (
                  <article
                    key={pillar.title}
                    className="rounded-2xl border hairline-border bg-white p-6"
                  >
                    <span className="inline-flex rounded-full border hairline-border bg-parchment p-2.5 text-brass">
                      <ServiceIcon name={pillar.icon} className="h-4 w-4" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {pillar.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t hairline-border bg-paper py-20 sm:py-28">
            <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="space-y-4 lg:col-span-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-brass">
                    Group Structure
                  </p>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                    An Integrated Ecosystem of Businesses.
                  </h2>
                  <p className="text-base leading-relaxed text-ink-secondary">
                    Ruhvion Holdings provides strategic direction, capital discipline, and
                    corporate oversight, while specialised operating divisions manage their
                    respective technical and media activities independently.
                  </p>
                </div>

                <div className="space-y-3 lg:col-span-7">
                  {[
                    {
                      tier: "01 · Parent Group",
                      title: "RUHVION GROUPS",
                      detail: "Unified corporate vision, ownership governance, and long-term stewardship.",
                    },
                    {
                      tier: "02 · Executive Oversight",
                      title: "Corporate Strategy & Group Management",
                      detail: "Capital allocation, risk controls, accountability, and cross-border alliances.",
                    },
                    {
                      tier: "03 · Operating Divisions",
                      title: "Tech, Engineering & Modern SEO  ·  Media & Marketing",
                      detail: "Dedicated specialist teams executing software, search, creative, and promotion mandates.",
                    },
                    {
                      tier: "04 · Execution Layer",
                      title: "Individual Business Operations",
                      detail: "Focused client engagements, product delivery, and day-to-day commercial operations.",
                    },
                  ].map((level) => (
                    <div
                      key={level.tier}
                      className="rounded-2xl border hairline-border bg-white p-5 sm:flex sm:items-center sm:justify-between sm:gap-6"
                    >
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-brass">
                          {level.tier}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-ink">
                          {level.title}
                        </h3>
                      </div>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-secondary sm:mt-0 sm:text-right">
                        {level.detail}
                      </p>
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-4 pt-2 text-sm font-medium">
                    <Link href="/systems" className="inline-flex items-center gap-1.5 text-ink hover:text-brass">
                      Tech, Engineering &amp; Modern SEO <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link href="/growth" className="inline-flex items-center gap-1.5 text-ink hover:text-brass">
                      Media &amp; Marketing <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="border-t hairline-border pt-12">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-3 lg:col-span-5">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-brass">
                      International Presence
                    </p>
                    <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                      Connecting Markets. Expanding Possibilities.
                    </h2>
                    <p className="text-base leading-relaxed text-ink-secondary">
                      Ruhvion Groups develops an internationally connected business ecosystem,
                      bringing together regional capabilities and cross-border opportunities.
                    </p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                    <article className="rounded-2xl border hairline-border bg-parchment p-6">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-brass">
                        Middle East
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink">
                        United Arab Emirates
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        Regional strategic partnerships, commercial coordination, and enterprise
                        engagement across the Gulf market.
                      </p>
                    </article>
                    <article className="rounded-2xl border hairline-border bg-parchment p-6">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-brass">
                        South Asia
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink">
                        India
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        Engineering, product design, analytical operations, and scalable digital
                        execution supporting group initiatives.
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t hairline-border bg-paper py-20 sm:py-28">
            <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-brass">
                    Leadership &amp; Governance
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                    Board of Directors
                  </h2>
                </div>
                <span className="max-w-sm text-sm leading-relaxed text-ink-muted">
                  Executive board profiles and governance mandates — revealing soon.
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { index: "01", role: "Board Member · Group Strategy" },
                  { index: "02", role: "Board Member · Operations & Governance" },
                  { index: "03", role: "Board Member · Technology & Systems" },
                  { index: "04", role: "Board Member · Media & Growth" },
                  { index: "05", role: "Board Member · Strategic Partnerships" },
                ].map((director) => (
                  <article
                    key={director.index}
                    aria-label={`Director ${director.index} — Revealing soon`}
                    className="relative overflow-hidden rounded-2xl border hairline-border bg-white p-6"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none blur-[6px] opacity-60"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-14 w-14 shrink-0 rounded-full bg-gradient-to-br from-ink/20 to-ink/5" />
                        <div className="space-y-2">
                          <div className="h-4 w-36 rounded bg-ink/20" />
                          <div className="h-3 w-28 rounded bg-brass/25" />
                        </div>
                      </div>
                      <div className="mt-5 space-y-2">
                        <div className="h-3 w-full rounded bg-ink/10" />
                        <div className="h-3 w-5/6 rounded bg-ink/10" />
                      </div>
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-between bg-white/45 p-6 backdrop-blur-[2px]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          {director.index}
                        </span>
                        <span className="rounded-full border hairline-border bg-white/95 px-3 py-1 text-xs font-medium text-ink shadow-xs">
                          Reveal soon
                        </span>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.1em] text-brass">
                          {director.role}
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink">
                          Director profile revealing soon
                        </p>
                      </div>
                    </div>
                  </article>
                ))}

                <article className="flex min-h-[11rem] flex-col justify-between rounded-2xl border border-dashed hairline-border bg-parchment/70 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-muted">06+</span>
                    <span className="rounded-full border hairline-border bg-white px-3 py-1 text-xs font-medium text-brass">
                      Expanding Board
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                      More coming soon
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      Additional board appointments and executive governance biographies will be
                      announced here.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </>
      )}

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
