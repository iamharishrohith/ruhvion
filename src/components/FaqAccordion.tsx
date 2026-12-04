"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { FaqItem } from "@/lib/ruhvion-data";
import { RUHVION_EASE } from "./MotionPrimitives";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y hairline-border border-t border-b hairline-border">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <h3 className="text-base font-medium text-ink transition-colors duration-200 group-hover:text-brass">
                {item.question}
              </h3>
              <span className="shrink-0 text-ink-muted transition-transform duration-200 group-hover:text-ink">
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.span
                      key="minus"
                      initial={{ opacity: 0, rotate: -45 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 45 }}
                      transition={{ duration: 0.16, ease: RUHVION_EASE }}
                      className="inline-flex"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="plus"
                      initial={{ opacity: 0, rotate: 45 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: -45 }}
                      transition={{ duration: 0.16, ease: RUHVION_EASE }}
                      className="inline-flex"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: RUHVION_EASE }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 text-sm text-ink-secondary leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
