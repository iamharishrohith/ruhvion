import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { HoldingsEnquirySection } from "./HoldingsEnquirySection";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  StaggerList,
  StaggerListItem,
  StepLineReveal,
} from "./MotionPrimitives";

const HERO_FOCUS_POINTS = [
  "Group strategy and long-term planning",
  "Business development and strategic partnerships",
  "Governance frameworks and group coordination",
] as const;

const SERVICE_DIVISIONS = [
  {
    index: "02",
    label: "SYSTEMS",
    title: "SaaS, AI & Automation",
    slug: "/systems",
    scope:
      "Custom software platforms, AI workflows, and operational automation.",
    linkLabel: "Explore Systems",
  },
  {
    index: "03",
    label: "GROWTH",
    title: "Media, Marketing & Digital Visibility",
    slug: "/growth",
    scope:
      "Technical SEO, answer-engine visibility, social media, and digital campaigns.",
    linkLabel: "Explore Growth",
  },
] as const;

const STRATEGIC_FOCUS = [
  {
    index: "01",
    title: "Business Development",
    detail:
      "Evaluating commercial opportunities and supporting the development of new business initiatives.",
  },
  {
    index: "02",
    title: "Strategic Partnerships",
    detail:
      "Building meaningful relationships that support shared objectives and long-term collaboration.",
  },
  {
    index: "03",
    title: "Group Coordination",
    detail:
      "Supporting alignment, clear responsibilities and consistent coordination across RUHVION.",
  },
  {
    index: "04",
    title: "Governance & Planning",
    detail:
      "Establishing clear priorities, decision-making principles and structured business plans.",
  },
] as const;

export function HoldingsPageView() {
  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="bg-paper pb-16 pt-6 sm:pb-20 sm:pt-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal
            immediate
            y={8}
            duration={0.35}
            className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-12"
          >
            <Link
              href="/services"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                strokeWidth={1.6}
              />
              All divisions
            </Link>
            <p className="text-sm font-semibold text-brass">Ruhvion Holdings</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-10 lg:gap-14">
            <div className="space-y-6 md:col-span-7">
              <Reveal immediate delay={0.04} y={16} duration={0.48}>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brass">
                  RUHVION HOLDINGS · CORPORATE DIVISION
                </p>
              </Reveal>

              <Reveal immediate delay={0.08} y={24} duration={0.56}>
                <h1 className="max-w-3xl text-[2.65rem] font-bold leading-[1.03] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.15rem]">
                  Stewardship for a connected business group.
                </h1>
              </Reveal>

              <Reveal immediate delay={0.14} y={18} duration={0.5}>
                <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-[1.1875rem]">
                  Ruhvion Holdings is the group-level corporate division of
                  RUHVION, providing strategic direction, business development,
                  governance planning and coordination across its business
                  divisions.
                </p>
              </Reveal>

              <StaggerList
                immediate
                delayChildren={0.2}
                stagger={0.08}
                className="max-w-xl divide-y hairline-border border-y hairline-border"
              >
                {HERO_FOCUS_POINTS.map((item) => (
                  <StaggerListItem
                    key={item}
                    className="py-3.5 text-base font-medium leading-relaxed text-ink"
                  >
                    {item}
                  </StaggerListItem>
                ))}
              </StaggerList>

              <Reveal
                immediate
                delay={0.26}
                y={16}
                duration={0.46}
                className="flex flex-wrap items-center gap-5 pt-2"
              >
                <a
                  href="#enquire"
                  className="tactile-press group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-gallery transition-all duration-200 hover:opacity-95 hover:shadow-[0_10px_24px_rgba(17,21,27,0.16)]"
                >
                  Discuss a partnership
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#group-structure"
                  className="inline-flex min-h-12 items-center px-1 text-sm font-semibold text-ink transition-colors duration-200 hover:text-brass"
                >
                  Explore group structure
                </a>
              </Reveal>
            </div>

            <aside className="space-y-4 md:col-span-5">
              <Reveal immediate delay={0.12} y={22} duration={0.56}>
                <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-parchment">
                  <Image
                    src="/images/holdings-architecture.jpg"
                    alt="Contemporary glass-and-limestone corporate headquarters architecture in natural daylight"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </figure>
              </Reveal>

              <Reveal immediate delay={0.2} y={20} duration={0.52}>
                <div className="rounded-2xl bg-parchment p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                    OUR MANDATE
                  </p>
                  <p className="mt-2.5 text-lg font-semibold leading-[1.4] tracking-[-0.02em] text-ink sm:text-[1.375rem]">
                    Aligning strategic priorities, governance and collaboration
                    across RUHVION.
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 2 — ABOUT HOLDINGS */}
      <section className="border-t hairline-border bg-gallery py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="space-y-2.5 lg:col-span-5" y={20} duration={0.5}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
              01 · About Holdings
            </p>
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-ink sm:text-4xl">
              A unified direction. Distinct capabilities.
            </h2>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-7"
            y={20}
            duration={0.52}
          >
            <p className="max-w-2xl text-[1.0625rem] leading-[1.72] text-ink-secondary sm:text-[1.1875rem] sm:leading-[1.72]">
              Ruhvion Holdings supports the strategic alignment and development
              of RUHVION, providing a shared direction across its business
              activities while maintaining clear roles and responsibilities for
              each division.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3 — GROUP STRUCTURE */}
      <section
        id="group-structure"
        className="scroll-mt-24 border-t hairline-border bg-paper py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
          <Reveal
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
            y={20}
            duration={0.5}
          >
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                02 · Group Structure
              </p>
              <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-ink sm:text-4xl">
                One group. Distinct areas of expertise.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-ink-secondary">
              Holdings provides group-level direction and coordination, while
              Systems and Growth operate as independent RUHVION service
              divisions with distinct areas of expertise.
            </p>
          </Reveal>

          <div>
            {/* Root Group Marker */}
            <Reveal y={14} duration={0.44}>
              <div className="flex flex-col items-center">
                <span className="rounded-full border border-ink/20 bg-gallery px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.16em] text-ink">
                  RUHVION GROUP
                </span>
                <div
                  aria-hidden="true"
                  className="h-5 w-px bg-[var(--hairline-strong)]"
                />
              </div>
            </Reveal>

            {/* Primary Group-Level Role: HOLDINGS */}
            <Reveal y={20} duration={0.52}>
              <div className="rounded-2xl border border-ink/25 bg-parchment p-6 shadow-[0_10px_28px_rgba(17,21,27,0.05)] ring-1 ring-ink/10 sm:p-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                      01 · HOLDINGS
                    </p>
                    <h3 className="text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.875rem]">
                      Ruhvion Holdings
                    </h3>
                  </div>
                  <p className="max-w-lg text-base font-medium leading-relaxed text-ink sm:text-[1.0625rem]">
                    Group-level strategic direction and coordination.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Clean Structural Connector */}
            <div aria-hidden="true" className="hidden md:block">
              <div className="mx-auto h-6 w-px bg-[var(--hairline-strong)]" />
              <div className="mx-auto grid max-w-[calc(50%+0.75rem)] grid-cols-2">
                <div className="h-6 border-l border-t border-ink/25" />
                <div className="h-6 border-r border-t border-ink/25" />
              </div>
            </div>

            {/* Separate Independent Service Divisions */}
            <StaggerGroup
              className="mt-5 grid grid-cols-1 gap-6 md:mt-0 md:grid-cols-2"
              stagger={0.12}
              amount={0.2}
            >
              {SERVICE_DIVISIONS.map((div) => (
                <StaggerItem key={div.index} y={20} duration={0.48}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border hairline-border bg-gallery p-6 transition-colors duration-200 hover:border-ink/30 sm:p-8">
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brass">
                        {div.index} · {div.label}
                      </p>
                      <h3 className="text-xl font-semibold tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-brass sm:text-2xl">
                        {div.title}
                      </h3>
                      <p className="text-base leading-relaxed text-ink-secondary">
                        {div.scope}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline-border pt-4">
                      <span className="text-xs font-semibold tracking-[0.01em] text-ink-secondary">
                        Independent RUHVION service division
                      </span>
                      <Link
                        href={div.slug}
                        className="group/link inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-ink transition-colors duration-200 hover:text-brass"
                      >
                        {div.linkLabel}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* SECTION 4 — STRATEGIC FOCUS */}
      <section className="border-t hairline-border bg-gallery py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
          <Reveal className="max-w-2xl space-y-2.5" y={20} duration={0.5}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
              03 · Strategic Focus
            </p>
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-ink sm:text-4xl">
              Focused on long-term business development.
            </h2>
          </Reveal>

          <StaggerGroup
            className="grid grid-cols-1 gap-x-14 gap-y-11 sm:gap-y-12 md:grid-cols-2"
            stagger={0.1}
            amount={0.2}
          >
            {STRATEGIC_FOCUS.map((item, idx) => (
              <StaggerItem key={item.index} y={22} duration={0.5}>
                <article className="relative border-t hairline-border pt-7 transition-colors duration-300 hover:border-brass/50">
                  <StepLineReveal delay={idx * 0.1} />
                  <p className="font-mono text-xs font-semibold text-brass">
                    {item.index}
                  </p>
                  <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.375rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[1.0625rem] leading-[1.7] text-ink-secondary">
                    {item.detail}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 5 — PARTNERSHIPS & ENQUIRY */}
      <HoldingsEnquirySection />
    </>
  );
}
