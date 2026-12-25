"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Pause, Play, RotateCcw } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Learn MATLAB & Overleaf",
    badge: "Workshop Track",
    desc: "Start with our hands-on primers covering matrix computation, plotting, simulations, and publication-ready LaTeX authoring.",
    image: "/linpack/hero-image-2.jpg",
    metric: "150+ attendees at Inaugural Primer",
    code: "hsvImage = rgb2hsv(inputFrame);",
  },
  {
    num: "02",
    title: "Build in Live Labs",
    badge: "Guided Sessions",
    desc: "Join campus coding halls with peers and mentors to debug scripts, build signal-processing pipelines, and solve engineering problems.",
    image: "/linpack/hero-image.jpg",
    metric: "10+ technical workshops hosted",
    code: "signal_fft = abs(fft(sample));",
  },
  {
    num: "03",
    title: "Compete & Prototype",
    badge: "Flagship Hackathons",
    desc: "Take your architecture deck from online screening to a live working prototype at Hack Matrix and MatlabVerse.",
    image: "/linpack/hackmatrix.png",
    metric: "35+ projects shipped across teams",
    code: "hack_matrix --round=final --team=squad",
  },
  {
    num: "04",
    title: "Grow the Community",
    badge: "Campus Culture",
    desc: "Technical rigor meets high-energy campus showcases like VITB Got Latent Season 2 with 400+ students.",
    image: "/linpack/gallery/VITB_Got_Latent_Season_2/1.webp",
    metric: "400+ attendees in a single day",
    code: "linpack.community.connect(\"VITB\");",
  },
];

const STEP_DURATION = 5200;

/**
 * Interactive 01 / ABOUT LINPACK walkthrough with auto-play progress bar,
 * Pause/Play toggle, and smooth clip-path photo transitions.
 */
export function JourneySection() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const current = STEPS[active];

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % STEPS.length);
    }, STEP_DURATION);
    return () => window.clearInterval(id);
  }, [autoPlay, active]);

  return (
    <section
      id="about"
      className="scroll-mt-24 py-20 sm:py-28 overflow-x-clip transition-colors duration-300"
      style={{ background: "var(--paper)" }}
    >
      <div className="wrap">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>
              01 · About LINPACK
            </span>
            <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
              From curiosity.{" "}
              <span className="prix-em relative inline-block" style={{ color: "var(--green-stroke)" }}>
                To shipped systems.
                <svg
                  viewBox="0 0 260 14"
                  className="w-full h-3 absolute -bottom-1 left-0 overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10 Q 130 2 257 9"
                    stroke="#228a56"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    pathLength="1"
                    className="pen-stroke-animate"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="max-w-sm text-[15.5px] leading-relaxed md:text-right" style={{ color: "var(--soft)" }}>
              LINPACK is the official MATLAB &amp; Overleaf technical community at VIT Bhopal University — uniting computation, research, and campus energy.
            </p>
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex min-h-[36px] items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.1em] transition-colors"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3 w-3" /> Auto-playing
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" /> Auto-play paused
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Vertical Step List sliding in from LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {STEPS.map((step, i) => {
              const isCurrent = i === active;
              const isPassed = i < active;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative overflow-hidden group flex items-start gap-4 rounded-[14px] border p-5 text-left transition-all duration-300 ${
                    isCurrent ? "shadow-[0_12px_30px_rgba(0,0,0,0.12)]" : ""
                  }`}
                  style={{
                    borderColor: isCurrent ? "var(--line-strong)" : "var(--line)",
                    background: isCurrent ? "var(--card)" : "var(--wash)",
                  }}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono-tech text-[11px] font-medium transition-all ${
                      isCurrent
                        ? "bg-[#d9f747] text-[#14120c] ring-4 ring-[#d9f747]/30"
                        : isPassed
                          ? "bg-[#228a56] text-white"
                          : "border"
                    }`}
                    style={!isCurrent && !isPassed ? { borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--muted)" } : undefined}
                  >
                    {isPassed ? <Check className="h-4 w-4" /> : step.num}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
                      {step.title}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed" style={{ color: "var(--soft)" }}>
                      {step.desc}
                    </p>
                  </div>

                  {/* Animated bottom progress bar inside active step */}
                  {isCurrent && autoPlay && (
                    <motion.span
                      key={`bar-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: STEP_DURATION / 1000, ease: "linear" }}
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-[#763984] via-[#228a56] to-[#d9f747]"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

          {/* Right: Dotted Workspace Preview Card (persistently mounted — zero blank-frame flicker!) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-[20px] border dot-matrix-light p-5 sm:p-7"
            style={{ borderColor: "var(--line-strong)", background: "var(--wash)" }}
          >
            <div
              className="overflow-hidden rounded-[14px] border shadow-[0_14px_38px_rgba(0,0,0,0.1)]"
              style={{ borderColor: "var(--line)", background: "var(--card)" }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5"
                style={{ borderColor: "var(--line)" }}
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.1em]" style={{ color: "var(--plum)" }}>
                  Step {current.num} · {current.badge}
                </span>
                <span className="rounded-full bg-[#d9f747] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#261029]">
                  {current.metric}
                </span>
              </div>

              {/* All 4 step images stay mounted & pre-decoded, crossfading purely on opacity */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#15151d] transform-gpu [backface-visibility:hidden]">
                {STEPS.map((step, i) => {
                  const isActive = i === active;
                  return (
                    <img
                      key={step.num}
                      src={step.image}
                      alt={step.title}
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-out transform-gpu [backface-visibility:hidden] ${
                        isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <code
                  className="rounded-md border px-3 py-1.5 font-mono-tech text-[12px]"
                  style={{ borderColor: "var(--line-strong)", background: "var(--wash)", color: "var(--ink)" }}
                >
                  {current.code}
                  <span className="cursor-blink ml-1 inline-block h-3 w-1.5 bg-[#d9f747] align-middle" />
                </code>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActive(0)}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#d9f747]"
                    style={{ borderColor: "var(--line-strong)", color: "var(--soft)" }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Start over
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive((active + 1) % STEPS.length)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#30152f] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#763984] transition-colors"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
