"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, GitBranch, Pause, Play, RotateCcw } from "lucide-react";
import { SITE } from "@/data/club";
import { useTheme } from "@/components/prix/ThemeProvider";
import { HERO_NODES } from "./hero/heroNodes";
import { IsometricStackSvg } from "./hero/IsometricStackSvg";
import { HeroReadoutCard } from "./hero/HeroReadoutCard";
import { HeroTitlePlate } from "./hero/HeroTitlePlate";

/**
 * 3D Isometric Hardware Stack Hero:
 * - Left: Interactive 3-tier extruded isometric stack with 4 satellite icon tiles
 * - Right top: Dark LED dot-matrix metric readout synced to the active tile
 * - Right bottom: Theme-aware editorial plate with display headline and CTAs
 */
export function PrixHero() {
  const { theme } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % HERO_NODES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused]);

  const activeNode = HERO_NODES[activeIdx];
  const isDark = theme === "dark";

  const handleReset = () => {
    setActiveIdx(0);
    setPaused(false);
    setPulseKey((k) => k + 1);
  };

  return (
    <section ref={heroRef} className="wrap pt-5 pb-12 sm:pt-7 sm:pb-16 overflow-x-clip">
      <div
        className="grid grid-cols-1 border shadow-[0_18px_50px_rgba(0,0,0,0.22)] lg:grid-cols-12 transition-colors duration-300"
        style={{ borderColor: "var(--line-strong)", background: "var(--paper)" }}
      >
        {/* LEFT FULL-HEIGHT PANEL: Precision 3D Isometric Hardware Stack */}
        <motion.div
          style={{
            x: leftX,
            borderColor: "var(--line-strong)",
            background: isDark ? "#0f0e16" : "#fcfaff",
          }}
          initial={{ x: -18 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 lg:row-span-2 flex min-h-[450px] sm:min-h-[540px] flex-col justify-between overflow-hidden border-b lg:border-b-0 lg:border-r p-5 sm:p-6 transition-colors duration-300"
        >
          {/* Top Bar */}
          <div
            className="relative z-10 flex items-center justify-between font-mono-tech text-[12px]"
            style={{ color: "var(--soft)" }}
          >
            <span className="inline-flex items-center gap-2">
              <GitBranch className="h-3.5 w-3.5" />
              {SITE.institution}
            </span>
            <Link
              href="/gallery"
              className="inline-flex min-h-[36px] items-center gap-1 transition-colors hover:opacity-75"
              style={{ color: "var(--ink)" }}
            >
              View gallery <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Radiant studio glow pool behind the 3D isometric stack */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: isDark
                ? "radial-gradient(circle, rgba(217,247,71,0.26) 0%, rgba(168,85,247,0.28) 42%, rgba(33,158,188,0.16) 66%, transparent 80%)"
                : "radial-gradient(circle, rgba(217,247,71,0.35) 0%, rgba(168,85,247,0.14) 55%, transparent 78%)",
            }}
          />

          {/* 3D ISOMETRIC SCENE */}
          <div className="relative my-auto flex w-full items-center justify-center py-2">
            <IsometricStackSvg
              activeIdx={activeIdx}
              onSelect={setActiveIdx}
              paused={paused}
              isDark={isDark}
              pulseKey={pulseKey}
            />
          </div>

          {/* Bottom Bar */}
          <div
            className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2 text-[12px] font-mono-tech"
            style={{ color: "var(--soft)" }}
          >
            <span className="inline-flex items-center gap-2.5 font-medium" style={{ color: "var(--green)" }}>
              <span className="relative flex h-2.5 w-2.5">
                <span className="ping-ring absolute inset-0 rounded-full bg-[#176644]" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-[#176644]" />
              </span>
              LINPACK connected
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-colors hover:border-[#d9f747]"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume animation" : "Pause animation"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[#d9f747]"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
              >
                {paused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* TOP-RIGHT PANEL: Dark LED Dot-Matrix Readout */}
        <HeroReadoutCard
          activeNode={activeNode}
          activeIdx={activeIdx}
          totalNodes={HERO_NODES.length}
          rightX={rightX}
          onNext={() => setActiveIdx((i) => (i + 1) % HERO_NODES.length)}
        />

        {/* BOTTOM-RIGHT PANEL: Theme-aware Editorial Plate */}
        <HeroTitlePlate rightX={rightX} rightY={rightY} />
      </div>
    </section>
  );
}
