"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Pause, Play } from "lucide-react";
import { JOURNEY_STEPS, STEP_DURATION } from "./journey/journeySteps";
import { JourneyPreview } from "./journey/JourneyPreview";

export function JourneySection() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const current = JOURNEY_STEPS[active];

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % JOURNEY_STEPS.length);
    }, STEP_DURATION);
    return () => window.clearInterval(id);
  }, [autoPlay, active]);

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28 overflow-x-clip transition-colors duration-300" style={{ background: "var(--paper)" }}>
      <div className="wrap">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>01 · About LINPACK</span>
            <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
              From curiosity.{" "}
              <span className="prix-em relative inline-block" style={{ color: "var(--green-stroke)" }}>
                To shipped systems.
                <svg viewBox="0 0 260 14" className="w-full h-3 absolute -bottom-1 left-0 overflow-visible" fill="none" aria-hidden="true">
                  <path d="M3 10 Q 130 2 257 9" stroke="#228a56" strokeWidth="2.5" strokeLinecap="round" pathLength="1" className="pen-stroke-animate" />
                </svg>
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="max-w-sm text-[15.5px] leading-relaxed md:text-right" style={{ color: "var(--soft)" }}>
              LINPACK is the official MATLAB &amp; Overleaf technical community at VIT Bhopal University — uniting computation, research, and campus energy.
            </p>
            <button type="button" onClick={() => setAutoPlay((p) => !p)} className="inline-flex min-h-[36px] items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.1em] transition-colors" style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}>
              {autoPlay ? (<><Pause className="h-3 w-3" /> Auto-playing</>) : (<><Play className="h-3 w-3 fill-current" /> Auto-play paused</>)}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {JOURNEY_STEPS.map((step, i) => {
              const isCurrent = i === active;
              const isPassed = i < active;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative overflow-hidden group flex items-start gap-4 rounded-[14px] border p-5 text-left transition-all duration-300 ${isCurrent ? "shadow-[0_12px_30px_rgba(0,0,0,0.12)]" : ""}`}
                  style={{ borderColor: isCurrent ? "var(--line-strong)" : "var(--line)", background: isCurrent ? "var(--card)" : "var(--wash)" }}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono-tech text-[11px] font-medium transition-all ${
                      isCurrent ? "bg-[#d9f747] text-[#14120c] ring-4 ring-[#d9f747]/30" : isPassed ? "bg-[#228a56] text-white" : "border"
                    }`}
                    style={!isCurrent && !isPassed ? { borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--muted)" } : undefined}
                  >
                    {isPassed ? <Check className="h-4 w-4" /> : step.num}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold tracking-[-0.02em]" style={{ color: "var(--ink)" }}>{step.title}</p>
                    <p className="mt-1 text-[13.5px] leading-relaxed" style={{ color: "var(--soft)" }}>{step.desc}</p>
                  </div>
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

          <JourneyPreview active={active} current={current} onReset={() => setActive(0)} onNext={() => setActive((active + 1) % JOURNEY_STEPS.length)} />
        </div>
      </div>
    </section>
  );
}
