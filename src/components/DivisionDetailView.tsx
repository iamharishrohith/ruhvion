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
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  StaggerList,
  StaggerListItem,
  StepLineReveal,
  TableRowReveal,
} from "./MotionPrimitives";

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
          <Reveal immediate y={8} duration={0.35} className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-16">
            <Link
              href="/services"
              className="group inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" strokeWidth={1.5} />
              All divisions
            </Link>
            <p className="text-sm font-medium text-brass">{division.name}</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-end md:gap-8 lg:gap-16">
            <div className="space-y-7 md:col-span-7">
              <Reveal immediate delay={0.04} y={18} duration={0.48}>
                <p className="max-w-2xl text-base font-medium text-ink-muted sm:text-lg">
                  {division.subtitle}
                </p>
              </Reveal>
              <Reveal immediate delay={0.08} y={26} duration={0.58}>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] text-ink sm:text-6xl md:text-5xl lg:text-7xl">
                  {division.headline}
                </h1>
              </Reveal>

              <Reveal immediate delay={0.14} y={20} duration={0.52}>
                <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
                  {division.directAnswer}
                </p>
              </Reveal>

              <StaggerList
                immediate
                delayChildren={0.2}
                stagger={0.09}
                className="max-w-2xl divide-y hairline-border border-y hairline-border"
              >
                {division.deliverables.map((item) => (
                  <StaggerListItem key={item} className="py-3.5 text-base leading-relaxed text-ink">
                    {item}
                  </StaggerListItem>
                ))}
              </StaggerList>

              <Reveal immediate delay={0.28} y={18} duration={0.48} className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(`Hello RUHVION, I would like to enquire about ${division.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press group inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-medium text-gallery transition-all duration-200 hover:bg-action-whatsapp-hover hover:shadow-[0_10px_24px_rgba(23,140,89,0.22)]"
                >
                  Enquire for {division.shortTitle}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.5} />
                </a>
                <a
                  href="#scope-matrix"
                  className="inline-flex min-h-12 items-center px-2 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  Inspect Scope
                </a>
              </Reveal>
            </div>

            <aside className="space-y-5 md:col-span-5">
              <Reveal immediate delay={0.14} y={24} duration={0.58}>
                <figure className="group relative aspect-[1.3] overflow-hidden rounded-2xl bg-parchment">
                  <Image src={division.image} alt={division.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-white/85 px-3 py-1.5 text-xs font-medium text-ink backdrop-blur-sm">{division.index} / RUHVION</span>
                </figure>
              </Reveal>
              <Reveal immediate delay={0.22} y={22} duration={0.55}>
                <div className="rounded-2xl border border-transparent bg-parchment p-6 transition-colors duration-300 hover:border-black/10 sm:p-7">
                  <p className="text-sm font-medium text-brass">Our mandate</p>
                  <p className="mt-3 text-2xl font-medium leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
                    {division.mandate}
                  </p>
                  <div className="mt-6 border-t hairline-border pt-4">
                    <p className="text-sm text-ink-muted">Engagement model</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{division.engagementModel}</p>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="scope-matrix"
        className="bg-gallery py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl space-y-9 px-5 sm:px-8">
          <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" y={14} duration={0.48}>
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                What we deliver
              </h2>
            </div>
            <span className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {division.engagementModel}
            </span>
          </Reveal>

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
                {division.scopeMatrix.map((row, idx) => (
                  <TableRowReveal
                    key={row.capability}
                    index={idx}
                    className="transition-colors duration-200 hover:bg-parchment/45"
                  >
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
                  </TableRowReveal>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
          <Reveal className="max-w-2xl" y={14} duration={0.48}>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              How we work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              A clear path from first conversation to work in operation.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-x-9 gap-y-8 md:grid-cols-3" stagger={0.16} amount={0.25}>
            {division.methodology.map((m, idx) => (
              <StaggerItem key={m.step} y={28} duration={0.55}>
                <article className="relative border-t hairline-border pt-5 transition-colors duration-300 hover:border-brass/50">
                  <StepLineReveal delay={idx * 0.16} />
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                    {m.detail}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-gallery py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
          <Reveal className="max-w-2xl" y={14} duration={0.48}>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              Frequently asked about {division.name}
            </h2>
          </Reveal>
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
