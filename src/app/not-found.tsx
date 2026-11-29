import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-6">
        <p className="font-mono text-xs text-brass">404 · Route Not Found</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink">
          This page does not exist.
        </h1>
        <p className="text-base text-ink-secondary">
          Return to the RUHVION service gateway or jump directly to one of our
          three operating divisions.
        </p>

        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            href="/services"
            className="tactile-press inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-gallery"
          >
            Service Gateway
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
          <Link
            href="/holdings"
            className="tactile-press rounded-lg border hairline-border bg-gallery px-4 py-3 text-sm text-ink"
          >
            01 Holdings
          </Link>
          <Link
            href="/systems"
            className="tactile-press rounded-lg border hairline-border bg-gallery px-4 py-3 text-sm text-ink"
          >
            02 Systems
          </Link>
          <Link
            href="/growth"
            className="tactile-press rounded-lg border hairline-border bg-gallery px-4 py-3 text-sm text-ink"
          >
            03 Growth
          </Link>
        </div>
      </div>
    </section>
  );
}
