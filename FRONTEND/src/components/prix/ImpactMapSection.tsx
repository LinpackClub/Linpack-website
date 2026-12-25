"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Cpu,
  FileText,
  GitBranch,
  Minus,
  Pause,
  Play,
  Plus,
  Users,
} from "lucide-react";
import { ImpactHeader } from "./impact/ImpactHeader";
import { ImpactPipelineSvg } from "./impact/ImpactPipelineSvg";

/**
 * Interactive Impact Map:
 * - Floating tilted 3D beveled squircle badges around the header
 * - Left interactive stepper card + code expression card
 * - Glowing purple/emerald PCB traces through central LINPACK processor die
 * - Live readout cards on the right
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
      {/* Faint crosshair + dot background */}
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
        <ImpactHeader paused={paused} />

        {/* INTERACTIVE NODE-GRAPH PIPELINE */}
        <div className="relative mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 items-center gap-3 lg:gap-6 lg:grid-cols-12">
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
                    <span
                      className="min-w-[24px] text-center font-mono-tech text-lg font-semibold tabular-nums"
                      style={{ color: "var(--ink)" }}
                    >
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
            <ImpactPipelineSvg formulaLabel={formulaLabel} paused={paused} />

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

          {/* Bottom Control Pill Bar */}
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
