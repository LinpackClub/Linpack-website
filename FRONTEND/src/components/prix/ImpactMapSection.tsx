"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Cpu,
  FileText,
  GitBranch,
  Github,
  Minus,
  Pause,
  Play,
  Plus,
  Share2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SITE } from "@/data/club";

/**
 * Interactive Impact Map inspired directly by the user's uploaded Prix screenshot!
 * - Floating tilted 3D beveled squircle badges around the header
 * - Hand-drawn emerald underline under italic headline word
 * - Left interactive stepper card + code expression card
 * - Glowing purple PCB traces merging into a central LINPACK processor die with rotating tick dial
 * - Glowing emerald PCB traces splitting into two live readout cards on the right
 * - Bottom segmented pill toggle ("Standard script" vs "LINPACK optimized") + Pause/Play trace button
 */
export function ImpactMapSection() {
  const [qty, setQty] = useState(4);
  const [optimized, setOptimized] = useState(true);
  const [paused, setPaused] = useState(false);

  const unitScore = optimized ? 25 : 10;
  const computeScore = qty * unitScore;
  const runtimeMs = qty === 0 ? 0 : optimized ? qty * 18 : qty * 64;
  const formulaLabel = `${qty} × ${optimized ? "25 pts" : "10 pts"}`;

  const dec = () => setQty((v) => Math.max(0, v - 1));
  const inc = () => setQty((v) => Math.min(20, v + 1));

  return (
    <section
      id="impact-map"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28 transition-colors duration-300"
      style={{ background: "var(--paper)" }}
    >
      {/* Faint crosshair + dot background echoing screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(var(--dot-color) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      <div className="wrap relative z-10">
        {/* Header with 4 floating tilted 3D beveled squircle badges */}
        <div className="relative mx-auto mb-14 max-w-3xl text-center">
          {/* Top-left floating emerald branch squircle */}
          <motion.span
            animate={paused ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex absolute -left-8 -top-4 h-12 w-12 rotate-[-12deg] items-center justify-center rounded-[28%] bg-gradient-to-br from-[#19a87a] to-[#0f7455] text-white shadow-[0_14px_28px_rgba(17,135,107,0.3)]"
          >
            <GitBranch className="h-5 w-5" />
          </motion.span>
          {/* Far-left dark GitHub squircle */}
          <motion.span
            animate={paused ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:flex absolute -left-32 top-16 h-12 w-12 rotate-[-15deg] items-center justify-center rounded-[28%] bg-gradient-to-br from-[#352a40] to-[#1a1421] text-white shadow-[0_14px_28px_rgba(0,0,0,0.35)]"
          >
            <Github className="h-5 w-5" />
          </motion.span>
          {/* Top-right blue code squircle */}
          <motion.span
            animate={paused ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex absolute -right-6 -top-2 h-12 w-12 rotate-[12deg] items-center justify-center rounded-[28%] bg-gradient-to-br from-[#5c7cfa] to-[#364fc7] text-white shadow-[0_14px_28px_rgba(72,105,244,0.32)]"
          >
            <Code2 className="h-5 w-5" />
          </motion.span>
          {/* Far-right orange shield squircle */}
          <motion.span
            animate={paused ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:flex absolute -right-32 top-16 h-12 w-12 rotate-[14deg] items-center justify-center rounded-[28%] bg-gradient-to-br from-[#ff873b] to-[#d9480f] text-white shadow-[0_14px_28px_rgba(233,102,33,0.32)]"
          >
            <ShieldCheck className="h-5 w-5" />
          </motion.span>

          <p className="inline-flex items-center gap-2 font-mono-tech text-[12px] mb-4" style={{ color: "var(--muted)" }}>
            <GitBranch className="h-3.5 w-3.5" style={{ color: "var(--plum)" }} />
            <span>Impact map · LINPACK Model #04</span>
          </p>

          <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
            Follow the{" "}
            <span className="prix-em relative inline-block" style={{ color: "var(--green-stroke)" }}>
              impact.
              <svg
                viewBox="0 0 210 18"
                className="absolute -bottom-2 left-0 h-4 w-full overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 11 Q105 2 206 10"
                  style={{ stroke: "var(--green-stroke)" }}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  pathLength="1"
                  className="pen-stroke-animate"
                />
                <path
                  d="M36 16 Q115 11 190 14"
                  style={{ stroke: "var(--green-stroke)" }}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-6 text-[16px]" style={{ color: "var(--soft)" }}>
            See how one tweak in{" "}
            <span className="inline-block rotate-[-2deg] rounded-[5px] bg-[#d9f747] px-2 py-0.5 font-mono-tech text-[13.5px] font-semibold text-[#14120c]">
              model.m
            </span>{" "}
            transforms compute output across the pipeline.
          </p>
        </div>

        {/* INTERACTIVE NODE-GRAPH PIPELINE */}
        <div className="relative mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* LEFT INPUT CARDS */}
            <div className="lg:col-span-3 flex flex-col gap-5">
              {/* Interactive Stepper Card with warm radiant orange rim */}
              <motion.div
                initial={{ opacity: 0, x: -42 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 rounded-[18px] border border-[#f97316]/55 p-4 shadow-[0_0_32px_rgba(249,115,22,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] transition-shadow hover:shadow-[0_0_46px_rgba(249,115,22,0.38)]"
                style={{ background: "var(--card)" }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f97316]/25 text-[#fb923c] shadow-[0_0_18px_rgba(249,115,22,0.35)]">
                  <Users className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="font-mono-tech text-[11px]" style={{ color: "var(--muted)" }}>
                    Team count
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={dec}
                      aria-label="Decrease team count"
                      className="flex h-7 w-7 items-center justify-center rounded-full border transition-colors hover:bg-[#d9f747] hover:text-[#14120c] hover:border-[#d9f747]"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink)" }}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[24px] text-center font-mono-tech text-lg font-semibold tabular-nums" style={{ color: "var(--ink)" }}>
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={inc}
                      aria-label="Increase team count"
                      className="flex h-7 w-7 items-center justify-center rounded-full border transition-colors hover:bg-[#d9f747] hover:text-[#14120c] hover:border-[#d9f747]"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink)" }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Expression Card with blazing electric violet neon glow */}
              <motion.div
                initial={{ opacity: 0, x: -42 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 rounded-[18px] border p-4 transition-shadow"
                style={{
                  borderColor: optimized ? "#c084fc" : "var(--line-strong)",
                  background: "var(--card)",
                  boxShadow: optimized
                    ? "0 0 42px rgba(168,85,247,0.42), inset 0 1px 0 rgba(255,255,255,0.16)"
                    : "0 14px 34px rgba(0,0,0,0.12)",
                }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f7df1e] font-mono-tech text-xs font-bold text-[#14120c] shadow-[0_0_20px_rgba(247,223,30,0.45)]">
                  .M
                </span>
                <div>
                  <p className="font-mono-tech text-[11px]" style={{ color: "var(--muted)" }}>
                    model.m · L12
                  </p>
                  <p className="mt-1 font-mono-tech text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
                    {optimized ? "svd(A) · stable" : "det(A) · naive"}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* CENTER PCB TRACES + RADIANT PROCESSOR DIE */}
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
                    style={{ transformOrigin: "280px 110px", filter: "drop-shadow(0 0 8px rgba(192,132,252,0.7))" }}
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

            {/* RIGHT LIVE OUTPUT CARDS */}
            <div className="lg:col-span-3 flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, x: 42 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 rounded-[18px] border border-[#34d399]/60 p-4 shadow-[0_0_36px_rgba(16,185,129,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] transition-shadow hover:shadow-[0_0_52px_rgba(16,185,129,0.45)]"
                style={{ background: "var(--card)" }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4869f4]/25 text-[#818cf8] shadow-[0_0_20px_rgba(72,105,244,0.4)]">
                  <Cpu className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono-tech text-[11px]" style={{ color: "var(--muted)" }}>
                    simulation.m
                  </p>
                  <p
                    className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[#4ade80]"
                    style={{ textShadow: "0 0 18px rgba(74,222,128,0.55)" }}
                  >
                    {computeScore} pts
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 42 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 rounded-[18px] border border-[#34d399]/60 p-4 shadow-[0_0_36px_rgba(16,185,129,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] transition-shadow hover:shadow-[0_0_52px_rgba(16,185,129,0.45)]"
                style={{ background: "var(--card)" }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#10b981]/25 text-[#34d399] shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono-tech text-[11px]" style={{ color: "var(--muted)" }}>
                    paper.tex
                  </p>
                  <p
                    className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[#4ade80]"
                    style={{ textShadow: "0 0 18px rgba(74,222,128,0.55)" }}
                  >
                    {runtimeMs} ms
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Control Pill Bar echoing screenshot */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <div
              className="inline-flex items-center rounded-full border p-1 shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
            >
              <button
                type="button"
                onClick={() => setOptimized(false)}
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  !optimized ? "bg-[#30152f] text-white" : ""
                }`}
                style={optimized ? { color: "var(--soft)" } : undefined}
              >
                <GitBranch className="h-3.5 w-3.5" /> Standard script
              </button>
              <button
                type="button"
                onClick={() => setOptimized(true)}
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  optimized
                    ? "bg-[#30152f] text-[#d9f747] shadow-[0_0_24px_rgba(217,247,71,0.35),inset_0_0_0_1px_rgba(217,247,71,0.45)]"
                    : ""
                }`}
                style={!optimized ? { color: "var(--soft)" } : undefined}
              >
                <Check className="h-3.5 w-3.5" /> LINPACK optimized
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume trace" : "Pause trace"}
              className="flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:border-[#d9f747]"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              {paused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4" />}
            </button>
          </div>

          <p className="mt-5 text-center text-sm" style={{ color: "var(--soft)" }}>
            <code
              className="mr-2 rounded px-2 py-0.5 font-mono-tech text-xs"
              style={{ background: "var(--wash)", color: "var(--ink)", border: "1px solid var(--line)" }}
            >
              {optimized ? "svd(A) · stable" : "det(A) · naive"}
            </code>
            {optimized
              ? "The optimized pipeline boosts numerical stability while cutting runtime by ~72%."
              : "Standard determinant scripts scale slower and lose precision on ill-conditioned matrices."}
          </p>
        </div>
      </div>
    </section>
  );
}
