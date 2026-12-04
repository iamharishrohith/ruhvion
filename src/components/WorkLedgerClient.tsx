"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CASE_STUDIES, type DivisionId } from "@/lib/ruhvion-data";
import { RUHVION_EASE } from "./MotionPrimitives";

const DIVISION_IMAGES: Record<DivisionId, { src: string; alt: string }> = {
  holdings: { src: "/images/venture-portfolio.jpg", alt: "Financial screens and printed performance charts" },
  systems: { src: "/images/saas-ai-card.svg", alt: "Centered software workflow with a central AI automation node" },
  growth: { src: "/images/digital-analytics.jpg", alt: "Digital marketing analytics on a laptop screen" },
};

type FilterOption = "all" | DivisionId;

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "holdings", label: "Holdings" },
  { id: "systems", label: "Systems" },
  { id: "growth", label: "Growth" },
];

export function WorkLedgerClient() {
  const [filter, setFilter] = useState<FilterOption>("all");

  const filtered =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.division === filter);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter case studies by division"
        className="inline-flex flex-wrap gap-1 border-b hairline-border"
      >
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className="relative min-h-11 cursor-pointer px-4 py-2 text-sm transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-brass"
                />
              )}
              <span
                className={`relative z-10 ${
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {f.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="divide-y hairline-border">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              layout="position"
              initial={{ opacity: 0, y: 22, scale: 0.985 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  duration: 0.42,
                  delay: Math.min(idx * 0.08, 0.24),
                  ease: RUHVION_EASE,
                },
              }}
              exit={{
                opacity: 0,
                y: -10,
                scale: 0.985,
                transition: { duration: 0.2, ease: RUHVION_EASE },
              }}
              className="interactive-card group grid grid-cols-1 gap-6 rounded-2xl border hairline-border bg-white p-4 sm:p-5 lg:grid-cols-12 lg:gap-8"
            >
              <div className="relative aspect-[1.65] overflow-hidden rounded-xl bg-parchment sm:aspect-[2.2] lg:col-span-4 lg:aspect-[1.08]">
                <Image src={DIVISION_IMAGES[item.division].src} alt={DIVISION_IMAGES[item.division].alt} fill sizes="(max-width: 1024px) 100vw, 32vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur-sm transition-colors duration-200 group-hover:bg-white">{item.divisionLabel.replace(/^\d+\s*/, "")}</span>
              </div>
              <div className="space-y-2 lg:col-span-3">
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-brass">{item.divisionLabel.replace(/^\d+\s*/, "")}</span>
                  <span className="text-ink-muted">{item.sector}</span>
                </div>
                <h2 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink transition-colors duration-200 group-hover:text-brass">{item.title}</h2>
                <Link
                  href={`/${item.division}`}
                  className="group/link inline-flex min-h-11 items-center gap-1 pt-2 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  Explore division
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" strokeWidth={1.5} />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 text-base sm:grid-cols-3 lg:col-span-8">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-ink">Challenge</p>
                  <p className="text-ink-secondary leading-relaxed">
                    {item.challenge}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-ink">Execution</p>
                  <p className="text-ink-secondary leading-relaxed">
                    {item.execution}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-brass">Outcome</p>
                  <p className="text-ink font-medium leading-relaxed">
                    {item.outcome}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
