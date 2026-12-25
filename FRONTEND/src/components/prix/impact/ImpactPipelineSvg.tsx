"use client";

import { motion } from "framer-motion";
import { GitBranch, Share2 } from "lucide-react";
import { SITE } from "@/data/club";

interface ImpactPipelineSvgProps {
  formulaLabel: string;
  paused: boolean;
}

export function ImpactPipelineSvg({
  formulaLabel,
  paused,
}: ImpactPipelineSvgProps) {
  return (
    <div className="lg:col-span-6 relative flex flex-col items-center justify-center py-6">
      {/* Intense ambient core halo shining behind the CPU */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[240px] w-[240px] rounded-full blur-3xl opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.6) 0%, rgba(16,185,129,0.34) 55%, transparent 78%)",
        }}
      />

      {/* Formula Badge floating above CPU — crisp contrast in BOTH Light & Dark modes */}
      <div className="relative z-10 mb-3 rounded-lg border border-[#d9f747]/70 bg-[#1a1622] px-3.5 py-1 font-mono-tech text-xs font-semibold text-[#d9f747] shadow-[0_0_20px_rgba(217,247,71,0.25)] tabular-nums">
        {formulaLabel}
      </div>

      <div className="relative flex w-full items-center justify-center">
        {/* Horizontal blazing neon PCB circuit SVG */}
        <svg
          viewBox="0 0 560 220"
          className="hidden sm:block w-full h-auto overflow-visible"
          fill="none"
        >
          <defs>
            <filter id="neonViolet" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6.5" result="b1" />
              <feGaussianBlur stdDeviation="2.2" result="b2" />
              <feMerge>
                <feMergeNode in="b1" />
                <feMergeNode in="b2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="neonEmerald" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6.5" result="b1" />
              <feGaussianBlur stdDeviation="2.2" result="b2" />
              <feMerge>
                <feMergeNode in="b1" />
                <feMergeNode in="b2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left purple input paths converging to merge node */}
          <path d="M0 54 H88 C118 54 118 110 148 110 H214" stroke="#c084fc" strokeOpacity="0.55" strokeWidth="2.6" />
          <path d="M0 166 H88 C118 166 118 110 148 110 H214" stroke="#c084fc" strokeOpacity="0.55" strokeWidth="2.6" />
          {!paused && (
            <>
              <path d="M0 54 H88 C118 54 118 110 148 110 H214" stroke="#c084fc" strokeWidth="5.2" pathLength="1" filter="url(#neonViolet)" className="pcb-pulse" />
              <path d="M0 54 H88 C118 54 118 110 148 110 H214" stroke="#ffffff" strokeWidth="1.8" pathLength="1" className="pcb-pulse" />
              <path d="M0 166 H88 C118 166 118 110 148 110 H214" stroke="#d8b4fe" strokeWidth="5.2" pathLength="1" filter="url(#neonViolet)" className="pcb-pulse-slow" />
              <path d="M0 166 H88 C118 166 118 110 148 110 H214" stroke="#ffffff" strokeWidth="1.8" pathLength="1" className="pcb-pulse-slow" />
            </>
          )}

          {/* Right emerald output paths splitting from processor die */}
          <path d="M346 110 H412 C442 110 442 54 472 54 H560" stroke="#34d399" strokeOpacity="0.55" strokeWidth="2.6" />
          <path d="M346 110 H412 C442 110 442 166 472 166 H560" stroke="#34d399" strokeOpacity="0.55" strokeWidth="2.6" />
          {!paused && (
            <>
              <path d="M346 110 H412 C442 110 442 54 472 54 H560" stroke="#34d399" strokeWidth="5.2" pathLength="1" filter="url(#neonEmerald)" className="pcb-pulse" />
              <path d="M346 110 H412 C442 110 442 54 472 54 H560" stroke="#ffffff" strokeWidth="1.8" pathLength="1" className="pcb-pulse" />
              <path d="M346 110 H412 C442 110 442 166 472 166 H560" stroke="#6ee7b7" strokeWidth="5.2" pathLength="1" filter="url(#neonEmerald)" className="pcb-pulse-slow" />
              <path d="M346 110 H412 C442 110 442 166 472 166 H560" stroke="#ffffff" strokeWidth="1.8" pathLength="1" className="pcb-pulse-slow" />
            </>
          )}

          {/* Concentric glowing tick-mark dial ring */}
          <circle cx="280" cy="110" r="90" stroke="#c084fc" strokeOpacity="0.65" strokeWidth="1.6" />
          <circle
            cx="280"
            cy="110"
            r="76"
            stroke="#d8b4fe"
            strokeWidth="7"
            strokeDasharray="1.8 5.8"
            opacity="0.82"
            className={paused ? "" : "reel-ring-spin"}
            style={{
              transformOrigin: "280px 110px",
              filter: "drop-shadow(0 0 8px rgba(192,132,252,0.7))",
            }}
          />
          <circle cx="280" cy="110" r="62" stroke="#34d399" strokeWidth="1.8" strokeDasharray="8 6" opacity="0.85" />

          {/* Glowing terminal connector circles */}
          <circle cx="0" cy="54" r="5" fill="#e9d5ff" filter="url(#neonViolet)" />
          <circle cx="0" cy="166" r="5" fill="#e9d5ff" filter="url(#neonViolet)" />
          <circle cx="560" cy="54" r="5" fill="#6ee7b7" filter="url(#neonEmerald)" />
          <circle cx="560" cy="166" r="5" fill="#6ee7b7" filter="url(#neonEmerald)" />
        </svg>

        {/* Left Circular Merge Badge */}
        <div
          className="hidden sm:flex absolute left-[24%] h-10 w-10 items-center justify-center rounded-full border border-[#c084fc]/70 shadow-[0_0_24px_rgba(168,85,247,0.45)]"
          style={{ background: "var(--card)", color: "#d8b4fe" }}
        >
          <GitBranch className="h-4 w-4" />
        </div>

        {/* Right Circular Splitter Badge */}
        <div
          className="hidden sm:flex absolute right-[24%] h-10 w-10 items-center justify-center rounded-full border border-[#34d399]/70 shadow-[0_0_24px_rgba(16,185,129,0.45)]"
          style={{ background: "var(--card)", color: "#6ee7b7" }}
        >
          <Share2 className="h-4 w-4" />
        </div>

        {/* Central Blazing Processor Die housing real LINPACK knot logo */}
        <motion.div
          whileHover={{ scale: 1.09 }}
          className="sm:absolute flex h-24 w-24 items-center justify-center rounded-[22px] border-2 border-[#e9d5ff] bg-gradient-to-br from-[#3b2152] via-[#1c1028] to-[#0b0710] shadow-[0_0_55px_rgba(168,85,247,0.75),0_0_95px_rgba(33,158,188,0.4),inset_0_1px_1px_rgba(255,255,255,0.45)]"
        >
          <img
            src={SITE.logo}
            alt="LINPACK Core"
            className={`h-14 w-14 object-contain drop-shadow-[0_0_18px_rgba(56,189,248,0.95)] ${
              paused ? "" : "animate-slow-spin"
            }`}
          />
        </motion.div>
      </div>

      <p className="mt-3 font-mono-tech text-xs" style={{ color: "var(--muted)" }}>
        linpack()
      </p>
    </div>
  );
}
