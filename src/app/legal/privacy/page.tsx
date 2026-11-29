import type { Metadata } from "next";
import React from "react";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RUHVION collects, processes, and protects enquiry and operational data.",
  alternates: { canonical: `${SITE_CONFIG.url}/legal/privacy` },
};

export default function PrivacyPage() {
  return (
    <article className="bg-gallery py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-8">
        <header className="space-y-3 border-b hairline-border pb-6">
          <p className="text-xs font-mono text-ink-muted">Governance &amp; Legal</p>
          <h1 className="font-serif text-4xl text-ink">Privacy Policy</h1>
          <p className="text-xs font-mono text-ink-muted">
            Effective: November 2026 · RUHVION
          </p>
        </header>

        <div className="space-y-6 text-sm text-ink-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-medium text-ink">
              1. Information We Collect
            </h2>
            <p>
              When you submit a Direct Mail Brief or initiate a WhatsApp enquiry,
              RUHVION collects only the details you explicitly provide: your name,
              work email address, selected division, and project scope message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-ink">
              2. How We Use Enquiry Data
            </h2>
            <p>
              Submitted information is used strictly to evaluate your partnership,
              software engineering, or growth mandate and respond to your request.
              We never sell, rent, or distribute contact records to third-party
              brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-ink">
              3. Data Retention &amp; Deletion
            </h2>
            <p>
              You may request access to, correction of, or deletion of your
              enquiry records at any time by writing to{" "}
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
