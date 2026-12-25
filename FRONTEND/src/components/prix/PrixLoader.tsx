"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SITE } from "@/data/club";

const CIRCUMFERENCE = 2 * Math.PI * 66;

/**
 * Optical Iris Reveal Loader (Palomino elegance × cinema lens aperture):
 * 1) Real LINPACK emblem pops smoothly out of depth inside a precision compass aperture
 *    with a 1px electric chartreuse ring drawing 0° -> 360° synced to 00 -> 100%.
 * 2) At 100%, a confident 180ms beat leads into a subtle logo pop, then an SVG circular
 *    iris mask opens smoothly from the exact center outward (r: 0 -> 160vmax), revealing
 *    the live dark-mode dashboard through a crisp glowing aperture ring!
 */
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
        // Brief confident pause before opening the circular iris
        tOpen = window.setTimeout(() => {
          setPhase("opening");
        }, 200);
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
  const dashOffset = CIRCUMFERENCE * (1 - progress / 100);
  const status =
    progress < 40 ? "Initializing" : progress < 92 ? "Preparing studio" : "Ready";

  return (
    <div
      className="fixed inset-0 z-[1000] overflow-hidden select-none"
      aria-live="polite"
      aria-label="Loading LINPACK Club"
    >
      {/* TRUE CIRCULAR IRIS APERTURE VEIL (SVG mask hole expanding from exact center!) */}
      <svg
        className="pointer-events-none fixed inset-0 h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <mask id="linpackIrisMask">
            <rect width="1000" height="1000" fill="white" />
            <motion.circle
              cx="500"
              cy="500"
              initial={{ r: 0 }}
              animate={{ r: isOpening ? 960 : 0 }}
              transition={{ duration: 0.96, ease: [0.76, 0, 0.24, 1] }}
              fill="black"
            />
          </mask>
        </defs>

        {/* Matte Obsidian Veil with growing transparent circular cutout */}
        <rect
          width="1000"
          height="1000"
          fill="#050507"
          mask="url(#linpackIrisMask)"
        />

        {/* Whisper-thin radial polar guide rings visible on the veil */}
        <g
          mask="url(#linpackIrisMask)"
          stroke="rgba(255,255,255,0.045)"
          strokeWidth="1"
          fill="none"
        >
          <circle cx="500" cy="500" r="190" />
          <circle cx="500" cy="500" r="320" />
          <line x1="500" y1="0" x2="500" y2="1000" />
          <line x1="0" y1="500" x2="1000" y2="500" />
        </g>

        {/* Luminous expanding aperture lens rim synced to the cutout */}
        <motion.circle
          cx="500"
          cy="500"
          fill="none"
          stroke="#d9f747"
          initial={{ r: 0, opacity: 0, strokeWidth: 3 }}
          animate={{
            r: isOpening ? 960 : 0,
            opacity: isOpening ? [0.95, 0.55, 0] : 0,
            strokeWidth: isOpening ? 1.8 : 3,
          }}
          transition={{ duration: 0.96, ease: [0.76, 0, 0.24, 1] }}
        />
      </svg>

      {/* Ambient studio backlight halo behind the logo */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isOpening ? 0 : [0.22, 0.42, 0.28],
          scale: isOpening ? 2.2 : [0.92, 1.08, 0.98],
        }}
        transition={{
          duration: isOpening ? 0.55 : 3.2,
          repeat: isOpening ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none fixed left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(33,158,188,0.48) 0%, rgba(217,247,71,0.22) 48%, transparent 74%)",
        }}
      />

      {/* Foreground Chrome (fades cleanly as the circular iris opens) */}
      <motion.div
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="relative z-10 flex h-full w-full flex-col justify-between p-7 sm:p-12 text-white"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#d9f747]" />
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.26em] text-white/55">
              {SITE.fullName}
            </span>
          </div>
          <button
            type="button"
            onClick={skip}
            className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-white/45 transition-colors hover:text-[#d9f747]"
          >
            Skip
          </button>
        </div>

        {/* Centerpiece: Optical Logo Pop-Out inside Precision Compass Aperture */}
        <div className="my-auto flex flex-col items-center">
          <div className="relative flex h-44 w-44 items-center justify-center">
            {/* Rotating subtle compass tick ring */}
            <svg
              viewBox="0 0 160 160"
              className="reel-ring-spin absolute inset-0 h-full w-full opacity-55"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                r="76"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="4"
                strokeDasharray="1 9"
              />
            </svg>

            {/* Razor-thin 1px Progress Arc */}
            <svg
              viewBox="0 0 148 148"
              className="absolute inset-0 h-full w-full -rotate-90 p-1.5"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="74"
                cy="74"
                r="66"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
              <circle
                cx="74"
                cy="74"
                r="66"
                stroke="#d9f747"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                style={{
                  transition: "stroke-dashoffset 80ms linear",
                  filter: "drop-shadow(0 0 6px rgba(217,247,71,0.55))",
                }}
              />
            </svg>

            {/* Soft pulsing inner halo */}
            <motion.span
              aria-hidden="true"
              animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.22, 0.45, 0.22] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-24 w-24 rounded-full border border-[#d9f747]/35"
            />

            {/* Real LINPACK Emblem popping out cleanly from depth */}
            <motion.img
              src={SITE.logo}
              alt="LINPACK Club"
              initial={{ opacity: 0, scale: 0.42, filter: "blur(14px)" }}
              animate={{
                opacity: 1,
                scale: isOpening ? 1.18 : 1,
                filter: "blur(0px)",
              }}
              transition={{
                opacity: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                filter: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              }}
              className="relative h-20 w-20 sm:h-22 sm:w-22 object-contain drop-shadow-[0_0_24px_rgba(33,158,188,0.65)]"
            />
          </div>

          {/* Crisp tracked uppercase wordmark */}
          <div className="mt-7 overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl sm:text-[30px] font-medium uppercase tracking-[0.36em] pl-[0.36em] text-white"
            >
              {SITE.name}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-white/40"
          >
            {SITE.institution} · Est. 2023
          </motion.p>
        </div>

        {/* Bottom Edge: Quiet Status & Precision Tabular Counter */}
        <div className="flex flex-col gap-3">
          <div className="flex items-end justify-between">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-white/45">
              {status}
            </span>
            <span className="font-display text-4xl sm:text-5xl font-light leading-none tracking-[-0.04em] tabular-nums text-white">
              {String(progress).padStart(2, "0")}
              <span className="ml-0.5 text-base font-normal text-[#d9f747]">%</span>
            </span>
          </div>

          <div className="h-px w-full overflow-hidden bg-white/[0.08]">
            <div
              className="h-full bg-gradient-to-r from-[#219ebc] via-[#d9f747] to-[#ffffff] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
