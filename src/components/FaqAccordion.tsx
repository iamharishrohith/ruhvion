"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/ruhvion-data";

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
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <h3 className="text-base font-medium text-ink">
                {item.question}
              </h3>
              <span className="shrink-0 text-ink-muted">
                {isOpen ? (
                  <Minus className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                )}
              </span>
            </button>
            {isOpen && (
              <p className="mt-3 text-sm text-ink-secondary leading-relaxed max-w-3xl">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
