"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SITE } from "@/data/club";
import { IrisVeil } from "./loader/IrisVeil";
import { IrisApertureLogo } from "./loader/IrisApertureLogo";

/** Optical Iris Reveal Loader — orchestrated cleanly with modular SVG layers */
export function PrixLoader() {
  const [phase, setPhase] = useState<"loading" | "opening" | "done">("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 1900;
    const start = performance.now();
    let rafId = 0;
    let tOpen = 0;
    let tDone = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 2.8);
      setProgress(Math.min(100, Math.round(eased * 100)));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        tOpen = window.setTimeout(() => setPhase("opening"), 200);
        tDone = window.setTimeout(() => {
          setPhase("done");
          document.body.style.overflow = prevOverflow;
        }, 1220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(tOpen);
      window.clearTimeout(tDone);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const skip = () => {
    setProgress(100);
    setPhase("opening");
    window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, 650);
  };

  if (phase === "done") return null;

  const isOpening = phase === "opening";
  const status = progress < 40 ? "Initializing" : progress < 92 ? "Preparing studio" : "Ready";

  return (
    <div className="fixed inset-0 z-[1000] overflow-hidden select-none" aria-live="polite" aria-label="Loading LINPACK Club">
      <IrisVeil isOpening={isOpening} />

      <motion.div
        aria-hidden="true"
        animate={{ opacity: isOpening ? 0 : [0.22, 0.42, 0.28], scale: isOpening ? 2.2 : [0.92, 1.08, 0.98] }}
        transition={{ duration: isOpening ? 0.55 : 3.2, repeat: isOpening ? 0 : Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(33,158,188,0.48) 0%, rgba(217,247,71,0.22) 48%, transparent 74%)" }}
      />

      <motion.div
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="relative z-10 flex h-full w-full flex-col justify-between p-7 sm:p-12 text-white"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#d9f747]" />
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.26em] text-white/55">{SITE.fullName}</span>
          </div>
          <button type="button" onClick={skip} className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-white/45 transition-colors hover:text-[#d9f747]">
            Skip
          </button>
        </div>

        <IrisApertureLogo progress={progress} isOpening={isOpening} />

        <div className="flex flex-col gap-3">
          <div className="flex items-end justify-between">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-white/45">{status}</span>
            <span className="font-display text-4xl sm:text-5xl font-light leading-none tracking-[-0.04em] tabular-nums text-white">
              {String(progress).padStart(2, "0")}
              <span className="ml-0.5 text-base font-normal text-[#d9f747]">%</span>
            </span>
          </div>
          <div className="h-px w-full overflow-hidden bg-white/[0.08]">
            <div className="h-full bg-gradient-to-r from-[#219ebc] via-[#d9f747] to-[#ffffff] transition-[width] duration-75" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
