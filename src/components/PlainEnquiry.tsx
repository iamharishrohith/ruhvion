"use client";

import { useEffect, useRef } from "react";
import { add, enquiry } from "../world/pages.js";

/** The same enquiry as at the front desk, for the text page. */
export function PlainEnquiry() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("plain")) return;
    const about = new URLSearchParams(location.search).get("about");
    if (about) add(about);
    enquiry(box.current, {
      stop: true,
      react: () => {},
      close: () => {},
      go: () => {
        location.href = "/people";
      },
    });
  }, []);

  return <div className="eq" ref={box} />;
}
