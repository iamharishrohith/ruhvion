import React from "react";

interface MarkProps {
  className?: string;
}

/**
 * Signature 4-point star drawn from the negative space of the RUHVION emblem.
 */
export function FourPointStar({ className = "w-3 h-3" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1C12.7 7.6 16.4 11.3 23 12C16.4 12.7 12.7 16.4 12 23C11.3 16.4 7.6 12.7 1 12C7.6 11.3 11.3 7.6 12 1Z" />
    </svg>
  );
}

/**
 * Calligraphic monogram inspired by the RUHVION ink emblem.
 */
export function RuhvionMonogram({ className = "w-8 h-8" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36 28C32 18 46 12 58 20C68 27 78 24 90 22C74 36 52 46 38 62C26 76 34 94 52 96C68 98 76 78 88 54C93 44 102 42 104 50"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 52C20 72 30 88 46 92"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M52 24C44 36 42 46 54 46C64 46 68 34 60 26"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M56 68C56.4 71.2 58.8 73.6 62 74C58.8 74.4 56.4 76.8 56 80C55.6 76.8 53.2 74.4 50 74C53.2 73.6 55.6 71.2 56 68Z"
        fill="currentColor"
      />
    </svg>
  );
}
