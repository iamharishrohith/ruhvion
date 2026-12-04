import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FourPointStar } from "./RuhvionMark";
import { Reveal } from "./MotionPrimitives";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="bg-gallery">
      <Reveal className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20" y={12} duration={0.45}>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center text-ink" aria-label="RUHVION Home">
              <Image
                src="/images/ruhvion-logo.png"
                alt=""
                width={48}
                height={48}
                className="h-10 w-10 object-contain"
              />
              <span className="font-serif text-xl font-medium tracking-[0.12em]">
                RUHVION
              </span>
            </Link>
            <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-2 text-sm text-ink-muted">
              <FourPointStar className="w-2.5 h-2.5 text-brass" />
              <span>Holdings · Systems · Growth</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-medium text-ink">Divisions</h3>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/holdings" className="hover:text-ink transition-colors">
                  Ruhvion Holdings
                </Link>
              </li>
              <li>
                <Link href="/systems" className="hover:text-ink transition-colors">
                  SaaS, AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link href="/growth" className="hover:text-ink transition-colors">
                  Media, SEO &amp; AEO
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-medium text-ink">Company</h3>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/services" className="hover:text-ink transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-ink transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink transition-colors">
                  Enquiry Desk
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-medium text-ink">Resources</h3>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/legal/privacy" className="hover:text-ink transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-ink transition-colors">
                  Terms of Engagement
                </Link>
              </li>
              <li>
                <a href="/llms.txt" className="hover:text-ink transition-colors">
                  /llms.txt
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-ink transition-colors">
                  /sitemap.xml
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t hairline-border pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} RUHVION. All rights reserved.</p>
          <p>Response time: {SITE_CONFIG.responseSla}</p>
        </div>
      </Reveal>
    </footer>
  );
}
