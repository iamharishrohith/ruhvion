"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { RUHVION_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/services", label: "All Services" },
  { href: "/holdings", label: "Holdings" },
  { href: "/directors", label: "Directors" },
  { href: "/systems", label: "Systems" },
  { href: "/growth", label: "Growth" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-paper/90 backdrop-blur-md transition-colors duration-200">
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
                className={`group relative py-1 text-sm transition-colors duration-200 ${
                  active
                    ? "text-ink font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label === "All Services" ? "Services" : item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-brass"
                  />
                ) : (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-ink/30 transition-transform duration-200 ease-out group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={pathname.startsWith("/legal") ? "/contact#enquire" : "#enquire"}
            className="tactile-press group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-sm font-medium text-gallery transition-all duration-200 hover:opacity-95 hover:shadow-[0_8px_20px_rgba(17,21,27,0.16)]"
          >
            Enquire
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="tactile-press inline-flex min-h-11 min-w-11 lg:hidden items-center justify-center rounded-full border hairline-border bg-gallery text-ink hover:border-ink/35"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.16, ease: RUHVION_EASE }}
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -45 }}
                  transition={{ duration: 0.16, ease: RUHVION_EASE }}
                >
                  <Menu className="w-4 h-4" strokeWidth={1.5} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Origin-aware Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: RUHVION_EASE }}
            className="overflow-hidden border-b hairline-border bg-gallery lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03, ease: RUHVION_EASE }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm transition-colors duration-150 ${
                      pathname === item.href
                        ? "bg-parchment font-medium text-ink"
                        : "text-ink-secondary hover:bg-paper"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
