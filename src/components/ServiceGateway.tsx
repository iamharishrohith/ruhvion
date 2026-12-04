import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Building2, Cpu, ChartNoAxesColumnIncreasing, MessageCircle } from "lucide-react";
import { DIVISIONS, getWhatsAppUrl, type DivisionId } from "@/lib/ruhvion-data";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const VISUALS = {
  holdings: { icon: Building2, image: "/images/venture-portfolio.jpg" },
  systems: { icon: Cpu, image: "/images/saas-ai-card.svg" },
  growth: { icon: ChartNoAxesColumnIncreasing, image: "/images/digital-analytics.jpg" },
} as const;

export type DivisionCardOverride = {
  eyebrow?: string;
  title?: string;
  summary?: string;
  compactCategory?: {
    title: string;
    description: string;
    disciplines: string;
  };
};

type ServiceGatewayProps = {
  cardOverrides?: Partial<Record<DivisionId, DivisionCardOverride>>;
};

export function ServiceGateway({ cardOverrides }: ServiceGatewayProps = {}) {
  return (
    <section
      id="divisions"
      aria-labelledby="divisions-heading"
      className="bg-paper pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between" y={24} duration={0.55} amount={0.4}>
          <h2
            id="divisions-heading"
            className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          >
            One network. Three specialist teams.
          </h2>
        </Reveal>

        <StaggerGroup className="grid gap-5 md:grid-cols-3" stagger={0.13} amount={0.28}>
          {DIVISIONS.map((division) => {
            const override = cardOverrides?.[division.id];
            const eyebrow = override?.eyebrow ?? division.subtitle;
            const title = override?.title ?? division.name;
            const summary = override?.summary ?? division.summary;
            const compactCategory = override?.compactCategory;

            return (
              <StaggerItem key={division.id} y={32} duration={0.58} scale={0.97}>
                <article
                  className="interactive-card group flex h-full flex-col overflow-hidden rounded-2xl border hairline-border bg-white"
                >
                  <div className="relative aspect-[1.48] shrink-0 overflow-hidden bg-parchment">
                    <Image src={VISUALS[division.id].image} alt={division.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/85 p-2.5 text-ink shadow-sm backdrop-blur-sm transition-all duration-300 ease-out group-hover:scale-110 group-hover:text-brass">
                      {(() => {
                        const Icon = VISUALS[division.id].icon;
                        return <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />;
                      })()}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 font-mono text-xs text-ink backdrop-blur-sm transition-colors duration-200 group-hover:bg-white">{division.index}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-brass">
                      {eyebrow}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink transition-colors duration-200 group-hover:text-brass">{title}</h3>
                    <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-ink-secondary">{summary}</p>
                    {compactCategory && (
                      <div className="mt-4 rounded-xl border hairline-border bg-paper/80 px-3.5 py-3">
                        <p className="text-xs font-semibold tracking-[-0.01em] text-ink">
                          {compactCategory.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {compactCategory.description}
                        </p>
                        <p className="mt-2 font-mono text-[11px] font-medium tracking-[0.06em] text-brass">
                          {compactCategory.disciplines}
                        </p>
                      </div>
                    )}
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5">
                      <Link href={division.slug} className="group/link inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 hover:text-brass">
                        Explore division
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                      <a
                        href={getWhatsAppUrl(`Hello RUHVION, I would like to enquire about ${division.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-press inline-flex items-center gap-1.5 text-sm font-medium text-whatsapp transition-colors duration-200 hover:text-action-whatsapp-hover hover:underline"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        WhatsApp enquiry
                      </a>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
