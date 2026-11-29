import type { Metadata } from "next";
import React from "react";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

export const metadata: Metadata = {
  title: "Terms of Engagement",
  description: "General terms governing use of the RUHVION website and initial division enquiries.",
  alternates: { canonical: `${SITE_CONFIG.url}/legal/terms` },
};

export default function TermsPage() {
  return (
    <article className="bg-gallery py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-8">
        <header className="space-y-3 border-b hairline-border pb-6">
          <p className="text-xs font-mono text-ink-muted">Governance &amp; Legal</p>
          <h1 className="font-serif text-4xl text-ink">Terms of Engagement</h1>
          <p className="text-xs font-mono text-ink-muted">
            Effective: November 2026 · RUHVION
          </p>
        </header>

        <div className="space-y-6 text-sm text-ink-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-medium text-ink">
              1. Informational Scope
            </h2>
            <p>
              Content published across RUHVION, including division overviews for
              Ruhvion Holdings, SaaS, AI &amp; Automation, and Media, Marketing,
              SEO &amp; AEO, is provided for informational and scoping purposes
              and does not constitute a binding offer or investment solicitation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-ink">
              2. Project &amp; Venture Agreements
            </h2>
            <p>
              All commercial builds, retainers, and joint ventures are governed
              exclusively by executed Master Services Agreements, Statements of
              Work, or formal Holdings charters signed by authorized parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-ink">
              3. Intellectual Property
            </h2>
            <p>
              The RUHVION calligraphic emblem, wordmark, and site architecture
              remain the exclusive property of RUHVION. For licensing or press
              enquiries, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-ink underline underline-offset-4"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
