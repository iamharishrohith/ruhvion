import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Building2, Cpu, Clapperboard, MessageCircle } from "lucide-react";
import { DIVISIONS, getWhatsAppUrl } from "@/lib/ruhvion-data";
import { ServiceIcon } from "./ServiceIcon";

const DIVISION_ICONS = {
  holdings: Building2,
  systems: Cpu,
  growth: Clapperboard,
} as const;

export function ServiceGateway() {
  return (
    <section
      id="divisions"
      aria-labelledby="divisions-heading"
      className="bg-paper pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="divisions-heading"
            className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          >
            One network. Three specialist teams.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {DIVISIONS.map((division) => {
            const DivisionIcon = DIVISION_ICONS[division.id];
            const previewCapabilities = division.scopeMatrix.slice(0, 4);
            const remainingCount = division.scopeMatrix.length - previewCapabilities.length;

            return (
              <article
                key={division.id}
                className="group flex flex-col overflow-hidden rounded-2xl border hairline-border bg-white transition-shadow hover:shadow-[0_18px_50px_rgba(17,21,27,0.08)]"
              >
                <div className="relative aspect-[1.48] overflow-hidden bg-parchment">
                  <Image
                    src={division.image}
                    alt={division.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/85 p-2.5 text-ink shadow-sm backdrop-blur-sm">
                    <DivisionIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 font-mono text-xs text-ink backdrop-blur-sm">
                    {division.index}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-brass">
                    {division.subtitle}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">
                    {division.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {division.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t hairline-border pt-4">
                    {previewCapabilities.map((item) => (
                      <li
                        key={item.capability}
                        className="flex items-center gap-2 text-xs font-medium text-ink-secondary"
                      >
                        <ServiceIcon name={item.icon} className="h-3.5 w-3.5 shrink-0 text-brass" />
                        <span className="truncate">{item.capability}</span>
                      </li>
                    ))}
                    {remainingCount > 0 && (
                      <li className="pl-5 text-xs text-ink-muted">
                        +{remainingCount} more specialist capabilities
                      </li>
                    )}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5">
                    <Link
                      href={division.slug}
                      className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brass"
                    >
                      Explore division
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(`Hello RUHVION, I would like to enquire about ${division.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-whatsapp hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp enquiry
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
