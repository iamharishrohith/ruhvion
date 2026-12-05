import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ServiceGateway } from "@/components/ServiceGateway";
import { DualEnquirySection } from "@/components/DualEnquirySection";
import { buildOrganizationJsonLd } from "@/lib/seo";

export default function HomePage() {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <section className="bg-white px-4 py-4 sm:px-6 sm:py-6">
        <div className="relative isolate mx-auto max-w-[84rem] overflow-hidden rounded-3xl bg-white">
          <Image
            src="/images/majestic-mountain-range.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-white/72 via-white/42 via-55% to-transparent to-90%" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#fff_0%,transparent_6%,transparent_94%,#fff_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#fff_0%,transparent_6%,transparent_94%,#fff_100%)]" />
          <div className="mx-auto grid items-center gap-8 px-6 py-24 sm:px-8 md:grid-cols-12 md:gap-10 md:py-28 lg:gap-12 lg:px-12">
            <div className="md:col-span-8 lg:col-span-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                RUHVION Groups
              </p>
              <h1 className="max-w-5xl text-6xl font-semibold leading-[0.96] tracking-[-0.055em] text-ink sm:text-7xl md:text-[clamp(3.5rem,6vw,5rem)] lg:text-[clamp(5rem,7vw,7.5rem)]">
                Move good work forward.
              </h1>
              <div className="mt-7 border-l-2 border-brass pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
                  Architected by
                </p>
                <p className="mt-1 text-base font-semibold tracking-[-0.015em] text-ink sm:text-lg">
                  Academicians <span className="px-1.5 font-normal text-ink-muted">/</span> Domain Experts <span className="px-1.5 font-normal text-ink-muted">/</span> IT Professionals
                </p>
              </div>
              <div className="mt-7 flex flex-col items-start gap-6 lg:pb-2">
                <p className="max-w-md text-lg leading-relaxed text-ink-secondary sm:text-xl">
                  Venture stewardship, practical software, and digital growth for
                  teams building what comes next.
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <a href="#divisions" className="tactile-press inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-gallery transition-opacity hover:opacity-90">
                    Explore divisions <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link href="/work" className="inline-flex min-h-12 items-center gap-1 text-sm font-medium text-ink-muted transition-colors hover:text-ink">
                    Selected work <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
            <blockquote className="max-w-md drop-shadow-[0_1px_4px_rgba(255,255,255,0.95)] md:col-span-4 md:col-start-9 md:mb-4 md:justify-self-end lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                The RUHVION principle
              </p>
              <p className="mt-3 text-xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                “Trust is earned through the process. Results are the proof.”
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      <ServiceGateway />

      <DualEnquirySection defaultDivision="holdings" sourcePage="/" />
    </>
  );
}
