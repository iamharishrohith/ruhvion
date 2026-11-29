"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/services", label: "All Services" },
  { href: "/holdings", label: "Holdings" },
  { href: "/systems", label: "Systems" },
  { href: "/growth", label: "Growth" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link
          href="/"
          className="tactile-press flex shrink-0 items-center gap-2.5 text-ink"
          aria-label="RUHVION Home"
        >
          <Image
            src="/images/ruhvion-logo.png"
            alt=""
            width={48}
            height={48}
            priority
            className="h-10 w-10 object-contain"
          />
          <span className="font-serif text-xl font-medium tracking-[0.12em]">
            RUHVION
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm transition-colors duration-150 ${
                  active
                    ? "text-ink font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label === "All Services" ? "Services" : item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={pathname.startsWith("/legal") ? "/contact#enquire" : "#enquire"}
            className="tactile-press inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-sm font-medium text-gallery hover:opacity-90"
          >
            Enquire
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="tactile-press inline-flex min-h-11 min-w-11 lg:hidden items-center justify-center rounded-full border hairline-border bg-gallery text-ink"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Origin-aware Mobile Drawer (only on inner pages) */}
      {mobileOpen && (
        <div className="lg:hidden border-b hairline-border bg-gallery px-5 py-4">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm ${
                  pathname === item.href
                    ? "bg-parchment font-medium text-ink"
                    : "text-ink-secondary hover:bg-paper"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
