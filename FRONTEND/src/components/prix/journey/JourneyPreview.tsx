"use client";

import { motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { JOURNEY_STEPS, type JourneyStep } from "./journeySteps";

interface JourneyPreviewProps {
  active: number;
  current: JourneyStep;
  onReset: () => void;
  onNext: () => void;
}

export function JourneyPreview({ active, current, onReset, onNext }: JourneyPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="lg:col-span-7 rounded-[20px] border dot-matrix-light p-5 sm:p-7"
      style={{ borderColor: "var(--line-strong)", background: "var(--wash)" }}
    >
      <div className="overflow-hidden rounded-[14px] border shadow-[0_14px_38px_rgba(0,0,0,0.1)]" style={{ borderColor: "var(--line)", background: "var(--card)" }}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5" style={{ borderColor: "var(--line)" }}>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.1em]" style={{ color: "var(--plum)" }}>
            Step {current.num} · {current.badge}
          </span>
          <span className="rounded-full bg-[#d9f747] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#261029]">
            {current.metric}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#15151d] transform-gpu [backface-visibility:hidden]">
          {JOURNEY_STEPS.map((step, i) => {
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
          <code className="rounded-md border px-3 py-1.5 font-mono-tech text-[12px]" style={{ borderColor: "var(--line-strong)", background: "var(--wash)", color: "var(--ink)" }}>
            {current.code}
            <span className="cursor-blink ml-1 inline-block h-3 w-1.5 bg-[#d9f747] align-middle" />
          </code>

          <div className="flex items-center gap-2">
            <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#d9f747]" style={{ borderColor: "var(--line-strong)", color: "var(--soft)" }}>
              <RotateCcw className="h-3.5 w-3.5" /> Start over
            </button>
            <button type="button" onClick={onNext} className="inline-flex items-center gap-1.5 rounded-lg bg-[#30152f] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#763984] transition-colors">
              Next <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
