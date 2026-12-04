import React from "react";
import Link from "next/link";
import Image from "next/image";
import { DualEnquirySection } from "./DualEnquirySection";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

type PlaceholderCardItem = {
  id: string;
  role: string;
};

const BOARD_OF_DIRECTORS: PlaceholderCardItem[] = [
  { id: "board-chairman", role: "Chairman" },
  { id: "board-ceo", role: "CEO" },
  { id: "board-coo", role: "COO" },
  { id: "board-cfo", role: "CFO" },
  { id: "board-bod-1", role: "Board Member" },
  { id: "board-bod-2", role: "Board Member" },
  { id: "board-bod-3", role: "Board Member" },
];

const SHAREHOLDERS: PlaceholderCardItem[] = Array.from(
  { length: 12 },
  (_, index) => ({
    id: `shareholder-${index + 1}`,
    role: "Shareholder",
  })
);

function GovernancePlaceholderSection({
  id,
  eyebrow,
  heading,
  note,
  items,
  sectionClassName,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  note: string;
  items: PlaceholderCardItem[];
  sectionClassName: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t hairline-border py-14 sm:py-20 ${sectionClassName}`}
    >
      <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
        <Reveal
          className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between"
          y={20}
          duration={0.5}
        >
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
              {eyebrow}
            </p>
            <h2
              id={`${id}-heading`}
              className="text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-ink sm:text-4xl"
            >
              {heading}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {note}
          </p>
        </Reveal>

        <StaggerGroup
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          stagger={0.04}
          amount="some"
        >
          {items.map((item) => (
            <StaggerItem key={item.id} y={18} duration={0.45}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border hairline-border bg-gallery">
                <div className="flex aspect-[4/3] w-full items-center justify-center bg-parchment px-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Coming Soon
                  </p>
                </div>
                <div className="flex min-h-16 flex-1 items-center justify-center bg-brass px-5 py-4 text-center">
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-white sm:text-lg">
                    {item.role}
                  </h3>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/** Independent /directors view featuring a full-width architectural banner, centered introduction, Board of Directors (7 placeholders), and Shareholders (12 placeholders). */
export function DirectorsPageView() {
  return (
    <>
      {/* TOP BANNER */}
      <section
        aria-label="Directors page banner"
        className="relative h-40 w-full overflow-hidden bg-ink sm:h-48 lg:h-52"
      >
        <Image
          src="/images/directors-banner.jpg"
          alt="Contemporary glass-and-limestone corporate headquarters facade in natural daylight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_42%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/50 to-ink/35"
        />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-5 pb-5 sm:px-8 sm:pb-6">
          <Reveal immediate y={8} duration={0.35}>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-gallery/80 sm:text-sm">
                <li>
                  <Link
                    href="/"
                    className="transition-colors duration-200 hover:text-gallery"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gallery/55">
                  /
                </li>
                <li aria-current="page" className="font-semibold text-gallery">
                  Directors
                </li>
              </ol>
            </nav>
          </Reveal>
        </div>
      </section>

      {/* CENTERED INTRODUCTION SECTION */}
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal immediate delay={0.04} y={14} duration={0.46}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass sm:text-sm">
              RUHVION GROUP
            </p>
          </Reveal>
          <Reveal immediate delay={0.08} y={20} duration={0.54}>
            <h1 className="mt-3 text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.5rem]">
              Board of Directors &amp; Shareholders
            </h1>
          </Reveal>
          <Reveal immediate delay={0.14} y={16} duration={0.48}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
              A dedicated overview of RUHVION&apos;s governance and ownership
              structure.
            </p>
          </Reveal>
        </div>
      </section>

      <GovernancePlaceholderSection
        id="board-of-directors"
        eyebrow="Governance · Board"
        heading="Board of Directors"
        note="Leadership role categories are shown for reference. Formal appointments and director profiles will be published once confirmed."
        items={BOARD_OF_DIRECTORS}
        sectionClassName="bg-gallery"
      />

      <GovernancePlaceholderSection
        id="shareholders"
        eyebrow="Governance · Ownership"
        heading="Shareholders"
        note="Shareholder information will be published once formally confirmed."
        items={SHAREHOLDERS}
        sectionClassName="bg-parchment/45"
      />

      <DualEnquirySection defaultDivision="holdings" sourcePage="/directors" />
    </>
  );
}
