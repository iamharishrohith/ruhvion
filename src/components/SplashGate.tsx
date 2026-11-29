"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SESSION_KEY = "ruhvion_video_splash_seen";

export function SplashGate() {
  const prefersReducedMotion = useReducedMotion() === true;
  const [visible, setVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors and still dismiss the intro.
    }
    videoRef.current?.pause();
    setVisible(false);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors.
      }
      return;
    }

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // Show the intro when storage is unavailable.
    }

    const showTimer = window.setTimeout(() => setVisible(true), 80);
    const fallbackTimer = window.setTimeout(dismiss, 9000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [dismiss, prefersReducedMotion]);

  useEffect(() => {
    if (!visible || prefersReducedMotion) return;

    const video = videoRef.current;
    if (video) {
      video.play().catch(dismiss);
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      video?.pause();
    };
  }, [dismiss, prefersReducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible && !prefersReducedMotion && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="RUHVION brand introduction"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.55, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] overflow-hidden bg-white"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-contain"
            src="/videos/ruhvion-intro.mp4"
            poster="/images/ruhvion-intro-poster.jpg"
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onEnded={dismiss}
            onError={dismiss}
          />

          <button
            type="button"
            onClick={dismiss}
            className="tactile-press fixed bottom-6 right-6 z-10 rounded-full border border-black/10 bg-white/90 px-4 py-2 text-xs font-medium text-ink-muted shadow-sm backdrop-blur-sm transition-colors hover:text-ink sm:bottom-8 sm:right-8"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
