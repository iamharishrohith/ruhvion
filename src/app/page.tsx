import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ServiceGateway } from "@/components/ServiceGateway";
import { DualEnquirySection } from "@/components/DualEnquirySection";
import {
  HeroBackdropParallax,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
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
          <HeroBackdropParallax className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
            <Image
              src="/images/majestic-mountain-range.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </HeroBackdropParallax>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-white/72 via-white/42 via-55% to-transparent to-90%" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#fff_0%,transparent_6%,transparent_94%,#fff_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#fff_0%,transparent_6%,transparent_94%,#fff_100%)]" />
          <div className="mx-auto grid items-center gap-8 px-6 py-24 sm:px-8 md:grid-cols-12 md:gap-10 md:py-28 lg:gap-12 lg:px-12">
            <div className="md:col-span-8 lg:col-span-7">
              <Reveal immediate y={28} duration={0.62}>
                <h1 className="max-w-5xl text-6xl font-semibold leading-[0.96] tracking-[-0.055em] text-ink sm:text-7xl md:text-[clamp(3.5rem,6vw,5rem)] lg:text-[clamp(5rem,7vw,7.5rem)]">
                  Move good work forward.
                </h1>
              </Reveal>
              <div className="mt-8 flex flex-col items-start gap-6 lg:pb-2">
                <Reveal immediate delay={0.12} y={20} duration={0.55}>
                  <p className="max-w-md text-lg leading-relaxed text-ink-secondary sm:text-xl">
                    Venture stewardship, practical software, and digital growth for
                    teams building what comes next.
                  </p>
                </Reveal>
                <StaggerGroup
                  immediate
                  delayChildren={0.22}
                  stagger={0.11}
                  className="flex flex-wrap items-center gap-5"
                >
                  <StaggerItem y={18} duration={0.5}>
                    <a href="#divisions" className="tactile-press group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-gallery transition-all duration-200 hover:opacity-95 hover:shadow-[0_10px_24px_rgba(17,21,27,0.16)]">
                      Explore divisions <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1" aria-hidden="true" />
                    </a>
                  </StaggerItem>
                  <StaggerItem y={18} duration={0.5}>
                    <Link href="/work" className="group inline-flex min-h-12 items-center gap-1 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink">
                      Selected work <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                    </Link>
                  </StaggerItem>
                </StaggerGroup>
              </div>
            </div>
            <Reveal
              immediate
              delay={0.26}
              y={22}
              duration={0.6}
              className="md:col-span-4 md:col-start-9 md:mb-4 md:justify-self-end lg:col-span-4"
            >
              <blockquote className="max-w-md drop-shadow-[0_1px_4px_rgba(255,255,255,0.95)]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  The RUHVION principle
                </p>
                <p className="mt-3 text-xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                  “Trust is earned through the process. Results are the proof.”
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceGateway />

      <DualEnquirySection defaultDivision="holdings" sourcePage="/" />
    </>
  );
}
