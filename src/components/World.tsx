"use client";

import { useEffect } from "react";
import { keyOf } from "../lib/places";
import { SHELL } from "../world/shell";

const shell = { __html: SHELL };
let started = false;

const plain = () => {
  document.documentElement.classList.replace("world", "plain");
};

/** Starts the 3D view once. If it cannot run here, the text page of the same address is shown. */
export function World() {
  useEffect(() => {
    if (started) return;
    started = true;
    if (!document.documentElement.classList.contains("world")) return;
    if (!keyOf(location.pathname)) return plain();
    import("../world/engine.js").catch((error) => {
      console.error("The 3D view could not start", error);
      plain();
    });
  }, []);

  return <div id="world" dangerouslySetInnerHTML={shell} suppressHydrationWarning />;
}
