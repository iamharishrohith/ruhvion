"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

export const RUHVION_EASE = [0.22, 1, 0.36, 1] as const;

export const SECTION_VIEWPORT = { once: true, amount: 0.16 } as const;
export const CARD_VIEWPORT = { once: true, amount: 0.22 } as const;

declare global {
  interface Window {
    __ruhvionSplashDone?: boolean;
  }
}

/**
 * Waits until the SplashGate overlay is no longer obscuring the page
 * (either dismissed, ended, or not mounted due to reduced motion)
 * so entrance animations play visibly when the user first sees the content.
 */
export function useSplashReady() {
  const prefersReducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || window.__ruhvionSplashDone) {
      const id = window.requestAnimationFrame(() => setReady(true));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;
    let pollTimer = 0;
    let settled = false;

    const markReady = () => {
      if (settled) return;
      settled = true;
      window.__ruhvionSplashDone = true;
      setReady(true);
    };

    const watchSplash = () => {
      const dialog = document.querySelector(
        '[role="dialog"][aria-label="RUHVION brand introduction"]'
      );
      if (!dialog) {
        markReady();
        return;
      }

      const checkPosition = () => {
        if (settled) return;
        const current = document.querySelector(
          '[role="dialog"][aria-label="RUHVION brand introduction"]'
        );
        if (!current || current.getBoundingClientRect().top < -32) {
          markReady();
          return;
        }
        rafId = window.requestAnimationFrame(checkPosition);
      };
      rafId = window.requestAnimationFrame(checkPosition);
    };

    // SplashGate mounts its dialog after 80ms; wait 160ms before checking.
    pollTimer = window.setTimeout(watchSplash, 160);

    return () => {
      window.clearTimeout(pollTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return ready;
}

export function RuhvionMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.9, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: RUHVION_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  immediate?: boolean;
  amount?: number | "some" | "all";
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.58,
  y = 28,
  immediate = false,
  amount = 0.18,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const ready = useSplashReady();
  const isInView = useInView(ref, { once: true, amount });
  const active = immediate ? ready : ready && isInView;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, delay, ease: RUHVION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
  amount?: number | "some" | "all";
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.11,
  delayChildren = 0,
  immediate = false,
  amount = 0.22,
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const ready = useSplashReady();
  const isInView = useInView(ref, { once: true, amount });
  const active = immediate ? ready : ready && isInView;

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={active ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 26,
  duration = 0.55,
  scale = 0.98,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  scale?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, scale },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration, ease: RUHVION_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerList({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.12,
  immediate = false,
  amount = 0.2,
}: StaggerGroupProps) {
  const ref = useRef<HTMLUListElement>(null);
  const ready = useSplashReady();
  const isInView = useInView(ref, { once: true, amount });
  const active = immediate ? ready : ready && isInView;

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <motion.ul
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={active ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.ul>
  );
}

export function StaggerListItem({
  children,
  className,
  y = 14,
  duration = 0.48,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}) {
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: RUHVION_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

export function HeroBackdropParallax({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const ready = useSplashReady();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  const enableParallax = ready && !prefersReducedMotion;

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={enableParallax ? { y, scale } : undefined}
        className="relative h-full w-full will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0.78, scale: 1.04 }}
          animate={
            ready ? { opacity: 1, scale: 1 } : { opacity: 0.78, scale: 1.04 }
          }
          transition={{ duration: 0.95, ease: RUHVION_EASE }}
          className="relative h-full w-full"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function TableRowReveal({
  children,
  index,
  className,
}: {
  children: React.ReactNode;
  index: number;
  className?: string;
}) {
  const ref = useRef<HTMLTableRowElement>(null);
  const ready = useSplashReady();
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const active = ready && isInView;

  return (
    <motion.tr
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: 0.44,
        delay: Math.min(index * 0.08, 0.32),
        ease: RUHVION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.tr>
  );
}

export function StepLineReveal({
  delay = 0,
}: {
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const ready = useSplashReady();
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const active = ready && isInView;

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={active ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 0.55, delay, ease: RUHVION_EASE }}
      className="absolute left-0 top-0 h-[2px] w-16 origin-left bg-brass"
    />
  );
}
