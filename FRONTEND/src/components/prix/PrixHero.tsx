"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  GitBranch,
  Github,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { SITE } from "@/data/club";
import { useTheme } from "@/components/prix/ThemeProvider";

const NODES = [
  {
    id: "github",
    label: "GITHUB",
    value: "870+",
    metricTitle: "Participants reached",
    sub: "Workshops, Hack Matrix & MatlabVerse",
    x: 200,
    y: 162,
    Icon: Github,
  },
  {
    id: "research",
    label: "RESEARCH",
    value: "10+",
    metricTitle: "Technical workshops",
    sub: "MATLAB primers & IEEE LaTeX labs",
    x: 616,
    y: 158,
    Icon: GitBranch,
  },
  {
    id: "code",
    label: "MATLAB",
    value: "35+",
    metricTitle: "Projects shipped",
    sub: "Signal, vision & control prototypes",
    x: 192,
    y: 356,
    Icon: Code2,
  },
  {
    id: "verified",
    label: "OVERLEAF",
    value: "50+",
    metricTitle: "Active members",
    sub: "Cross-branch engineering community",
    x: 626,
    y: 354,
    Icon: CheckCircle2,
  },
];

/**
 * 3D Isometric Hardware Stack matching the user's uploaded reference video:
 * - True thick extruded rounded-square isometric plates (silver base, frosted mid slab
 *   with chartreuse light-curtain glow, vibrant electric-lime #d9f747 top plate with
 *   machined cooling vents, 3 white status LEDs, and real LINPACK logo on top face!)
 * - 4 thick beveled isometric satellite icon tiles connected by glowing violet PCB comets
 * - Dashed vertical guide lines, faint secondary traces, + crosshair grid
 * - Bottom status bar: pulsing green "LINPACK connected" + Reset pill + Pause/Play circle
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
      setActiveIdx((i) => (i + 1) % NODES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused]);

  const activeNode = NODES[activeIdx];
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
          {/* Top Bar matching reference video */}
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
              className="inline-flex items-center gap-1 transition-colors hover:opacity-75"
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
            <svg
              key={pulseKey}
              viewBox="0 0 820 520"
              className="w-full max-w-[660px] h-auto select-none overflow-visible"
              fill="none"
            >
              <defs>
                {/* High-intensity neon glow filter for violet PCB comets */}
                <filter id="violetComet" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="8" result="blur1" />
                  <feGaussianBlur stdDeviation="3" result="blur2" />
                  <feMerge>
                    <feMergeNode in="blur1" />
                    <feMergeNode in="blur2" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Radiant lime slab outer bloom */}
                <filter id="limeBloom" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="12" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Floor ambient shadow */}
                <radialGradient id="stackFloorShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={isDark ? "#000000" : "#5c4b6e"} stopOpacity={isDark ? "0.8" : "0.28"} />
                  <stop offset="65%" stopColor={isDark ? "#000000" : "#5c4b6e"} stopOpacity={isDark ? "0.35" : "0.1"} />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>

                {/* Top Electric Lime Surface Gradient */}
                <linearGradient id="limeTop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ecff75" />
                  <stop offset="48%" stopColor="#d4f636" />
                  <stop offset="100%" stopColor="#b8e116" />
                </linearGradient>

                {/* Lime Side Left / Right Bevels */}
                <linearGradient id="limeLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c4ec1f" />
                  <stop offset="100%" stopColor="#92bd09" />
                </linearGradient>
                <linearGradient id="limeRight" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#a7d213" />
                  <stop offset="100%" stopColor="#7da308" />
                </linearGradient>

                {/* Vertical chartreuse light glow rays shining between slabs */}
                <linearGradient id="limeRay" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#d9f747" stopOpacity="0.88" />
                  <stop offset="60%" stopColor="#c9ef36" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#b8e116" stopOpacity="0" />
                </linearGradient>

                {/* Base Ceramic / Smoked Metal Plate */}
                <linearGradient id="baseTop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? "#2d2a3a" : "#f4f2f7"} />
                  <stop offset="100%" stopColor={isDark ? "#1e1b28" : "#dcd7e5"} />
                </linearGradient>
                <linearGradient id="baseLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? "#221f2e" : "#dcd7e5"} />
                  <stop offset="100%" stopColor={isDark ? "#15131e" : "#b8b0c7"} />
                </linearGradient>
                <linearGradient id="baseRight" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? "#1b1825" : "#cac3d6"} />
                  <stop offset="100%" stopColor={isDark ? "#110f19" : "#a89fb8"} />
                </linearGradient>

                {/* Ceramic Satellite Tile Gradient */}
                <linearGradient id="tileTop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? "#2b2638" : "#ffffff"} />
                  <stop offset="100%" stopColor={isDark ? "#1c1826" : "#efeaf5"} />
                </linearGradient>
              </defs>

              {/* Faint isometric background grid */}
              <g stroke={isDark ? "rgba(255,255,255,0.045)" : "rgba(48,21,47,0.055)"} strokeWidth="1">
                <path d="M90 290 L410 105 L730 290 L410 475 Z" />
                <path d="M160 250 L480 435" />
                <path d="M260 192 L580 377" />
                <path d="M660 250 L340 435" />
                <path d="M560 192 L240 377" />
              </g>

              {/* Scattered architectural '+' crosshair marks */}
              {[
                [302, 132], [442, 74], [588, 128], [218, 282], [592, 272], [326, 444], [516, 428],
              ].map(([cx, cy], i) => (
                <g key={i} stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(48,21,47,0.28)"} strokeWidth="1.2">
                  <line x1={cx - 5} y1={cy} x2={cx + 5} y2={cy} />
                  <line x1={cx} y1={cy - 5} x2={cx} y2={cy + 5} />
                </g>
              ))}

              {/* Secondary ambient thin PCB lines */}
              <g stroke={isDark ? "rgba(196,181,253,0.16)" : "rgba(118,57,132,0.16)"} strokeWidth="1.1">
                <path d="M126 112 L248 182 L308 182" />
                <path d="M694 114 L574 184 L518 184" />
                <path d="M108 398 L254 316 L328 316" />
                <path d="M712 400 L568 316 L496 316" />
                <path d="M284 480 L388 422" />
                <path d="M532 480 L432 422" />
              </g>

              {/* 4 PRIMARY RADIANT NEON VIOLET SIGNAL TRACES */}
              {[
                "M228 188 L302 232 C314 239 322 246 336 246 H364",
                "M592 184 L518 228 C506 235 496 244 482 244 H456",
                "M214 380 L282 342 C294 335 304 336 322 336 H368",
                "M604 378 L536 340 C524 333 514 334 494 334 H452",
              ].map((d, i) => (
                <g key={i}>
                  <path
                    d={d}
                    stroke={isDark ? "rgba(192,132,252,0.58)" : "rgba(126,34,206,0.44)"}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  {!paused && (
                    <>
                      <path
                        d={d}
                        stroke={activeIdx === i ? "#d8b4fe" : "#a855f7"}
                        strokeWidth={activeIdx === i ? 6.5 : 4.5}
                        strokeLinecap="round"
                        pathLength="1"
                        filter="url(#violetComet)"
                        className={i % 2 === 0 ? "pcb-pulse" : "pcb-pulse-slow"}
                      />
                      <path
                        d={d}
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        pathLength="1"
                        className={i % 2 === 0 ? "pcb-pulse" : "pcb-pulse-slow"}
                      />
                    </>
                  )}
                </g>
              ))}

              {/* Terminal solder rings */}
              {[
                [228, 188], [592, 184], [214, 380], [604, 378],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3.5" fill={isDark ? "#0f0e16" : "#ffffff"} stroke="#9333ea" strokeWidth="1.6" />
              ))}

              {/* 4 THICK BEVELED ISOMETRIC SATELLITE TILES */}
              {NODES.map((node, i) => {
                const isSelected = activeIdx === i;
                const Icon = node.Icon;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setActiveIdx(i)}
                    onMouseEnter={() => setActiveIdx(i)}
                    style={{ cursor: "pointer" }}
                  >
                    {/* Tile ground shadow */}
                    <ellipse cx="0" cy="26" rx="54" ry="26" fill="url(#stackFloorShadow)" opacity="0.65" />

                    {/* Extruded side bevel with neon violet glow when active */}
                    <g transform="translate(0, 9)">
                      <g transform="scale(1, 0.577) rotate(45)">
                        <rect
                          x="-44"
                          y="-44"
                          width="88"
                          height="88"
                          rx="18"
                          fill={isSelected ? "#a855f7" : isDark ? "#2d2640" : "#cfc7dc"}
                          style={
                            isSelected
                              ? { filter: "drop-shadow(0 0 18px rgba(168,85,247,0.95))" }
                              : undefined
                          }
                        />
                      </g>
                    </g>

                    {/* Top glossy ceramic face with bright specular border */}
                    <g transform="scale(1, 0.577) rotate(45)">
                      <rect
                        x="-44"
                        y="-44"
                        width="88"
                        height="88"
                        rx="18"
                        fill="url(#tileTop)"
                        stroke={isSelected ? "#e9d5ff" : isDark ? "rgba(216,180,254,0.48)" : "#ddd5e8"}
                        strokeWidth={isSelected ? 3 : 1.7}
                      />
                    </g>

                    {/* Crisp icon physically printed in matching isometric plane */}
                    <g transform="scale(1, 0.577) rotate(-45) translate(-16, -16)">
                      <Icon
                        width={32}
                        height={32}
                        strokeWidth={2.2}
                        color={
                          isSelected
                            ? isDark
                              ? "#d9f747"
                              : "#7e22ce"
                            : isDark
                              ? "#eae4f5"
                              : "#30152f"
                        }
                      />
                    </g>
                  </g>
                );
              })}

              {/* Soft shadow directly under the central 3-tier hardware stack */}
              <ellipse cx="410" cy="396" rx="168" ry="86" fill="url(#stackFloorShadow)" />

              {/* ========== TIER 3: BOTTOM SILVER/METALLIC BASE SLAB ========== */}
              <g transform="translate(410, 326)">
                {/* Extruded bottom bevel */}
                <g transform="translate(0, 22)">
                  <g transform="scale(1, 0.577) rotate(45)">
                    <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#baseLeft)" stroke={isDark ? "rgba(255,255,255,0.12)" : "#b2a9c2"} strokeWidth="1.5" />
                  </g>
                </g>
                {/* Base top face */}
                <g transform="scale(1, 0.577) rotate(45)">
                  <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#baseTop)" stroke={isDark ? "rgba(255,255,255,0.22)" : "#ffffff"} strokeWidth="2" />
                  {/* Inner recessed chassis ring */}
                  <rect x="-78" y="-78" width="156" height="156" rx="22" fill={isDark ? "#14121d" : "#e9e5f0"} stroke={isDark ? "rgba(255,255,255,0.12)" : "#c9c1d6"} strokeWidth="1.4" />
                </g>
                {/* Vent slot accents on lower-right edge */}
                <line x1="20" y1="68" x2="72" y2="38" stroke="#3a2a42" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
              </g>

              {/* Vertical glowing cooling ribs rising from Tier 3 -> Tier 2 */}
              <g opacity="0.4">
                {Array.from({ length: 14 }).map((_, i) => (
                  <line
                    key={`brib-${i}`}
                    x1={328 + i * 12}
                    y1={290}
                    x2={328 + i * 12}
                    y2={330}
                    stroke={isDark ? "#d9f747" : "#9ca3af"}
                    strokeWidth="1.2"
                  />
                ))}
              </g>

              {/* ========== TIER 2: FROSTED GLASS MIDDLE SLAB ========== */}
              <g transform="translate(410, 268)">
                {/* Extruded middle rim */}
                <g transform="translate(0, 16)">
                  <g transform="scale(1, 0.577) rotate(45)">
                    <rect x="-100" y="-100" width="200" height="200" rx="34" fill={isDark ? "#232030" : "#e2dde9"} fillOpacity="0.9" stroke={isDark ? "rgba(217,247,71,0.22)" : "#d5cde0"} strokeWidth="1.5" />
                  </g>
                </g>
                {/* Top translucent face catching lime rays */}
                <g transform="scale(1, 0.577) rotate(45)">
                  <rect x="-100" y="-100" width="200" height="200" rx="34" fill={isDark ? "rgba(42,38,54,0.84)" : "rgba(255,255,255,0.88)"} stroke={isDark ? "rgba(255,255,255,0.28)" : "#ffffff"} strokeWidth="2" />
                  <rect x="-74" y="-74" width="148" height="148" rx="20" fill="#d9f747" fillOpacity="0.18" />
                </g>
              </g>

              {/* Luminous vertical chartreuse light-curtain rays shining visibly across the front gap */}
              <g className={paused ? "" : "animate-pulse"} opacity="0.72">
                {Array.from({ length: 18 }).map((_, i) => (
                  <line
                    key={`lray-${i}`}
                    x1={322 + i * 10.4}
                    y1={236 + Math.abs(i - 8.5) * 1.4}
                    x2={322 + i * 10.4}
                    y2={300 + (8.5 - Math.abs(i - 8.5)) * 2.2}
                    stroke="url(#limeRay)"
                    strokeWidth="2.4"
                  />
                ))}
              </g>

              {/* Dashed vertical alignment rails flanking the stack */}
              <line x1="274" y1="158" x2="274" y2="294" stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(48,21,47,0.34)"} strokeWidth="1.3" strokeDasharray="4 4" />
              <line x1="546" y1="158" x2="546" y2="294" stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(48,21,47,0.34)"} strokeWidth="1.3" strokeDasharray="4 4" />

              {/* ========== TIER 1: ELECTRIC CHARTREUSE #d9f747 TOP PLATE ========== */}
              <g className="animate-float-bob">
                <g transform="translate(410, 196)">
                  {/* Extruded lime bottom bevel (thick 26px hardware chassis!) */}
                  <g transform="translate(0, 24)">
                    <g transform="scale(1, 0.577) rotate(45)">
                      <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#limeRight)" stroke="#6f9206" strokeWidth="1.5" />
                    </g>
                  </g>
                  {/* Mid lime band */}
                  <g transform="translate(0, 12)">
                    <g transform="scale(1, 0.577) rotate(45)">
                      <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#limeLeft)" />
                    </g>
                  </g>
                  {/* Vibrant electric lime top surface with blazing specular shine */}
                  <g transform="scale(1, 0.577) rotate(45)" style={{ filter: "drop-shadow(0 0 26px rgba(217,247,71,0.58))" }}>
                    <rect
                      x="-102"
                      y="-102"
                      width="204"
                      height="204"
                      rx="34"
                      fill="url(#limeTop)"
                      stroke="#fbffd6"
                      strokeWidth="3.2"
                    />
                  </g>

                  {/* Left bezel machined cooling vent slits (centered cleanly inside 24px bevel) */}
                  <g stroke="#3d5204" strokeWidth="2.4" strokeLinecap="round" opacity="0.65">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <line key={`v-${i}`} x1={-84 + i * 7} y1={41 + i * 4} x2={-84 + i * 7} y2={52 + i * 4} />
                    ))}
                  </g>

                  {/* Right bezel 3 glowing white hardware status LEDs aligned to -0.577 slope */}
                  <g>
                    <ellipse cx="74" cy="52" rx="3.2" ry="2.5" fill="#ffffff" />
                    <ellipse cx="83" cy="46.8" rx="3.2" ry="2.5" fill="#ffffff" />
                    <ellipse cx="92" cy="41.6" rx="3.2" ry="2.5" fill="#ffffff" opacity="0.82" />
                  </g>

                  {/* Real official LINPACK Knot Logo machined in isometric plane on top face */}
                  <g transform="scale(1, 0.62) rotate(-45)">
                    <image
                      href={SITE.logo}
                      x="-48"
                      y="-48"
                      width="96"
                      height="96"
                      style={{
                        filter: "drop-shadow(0px 7px 6px rgba(34,46,2,0.42))",
                      }}
                    />
                  </g>
                </g>
              </g>
            </svg>
          </div>

          {/* Bottom Bar matching reference video exactly */}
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
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-colors hover:border-[#d9f747]"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume animation" : "Pause animation"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-[#d9f747]"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
              >
                {paused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* TOP-RIGHT PANEL: Dark LED Dot-Matrix Readout synced to active node */}
        <motion.div
          style={{
            x: rightX,
            background: "linear-gradient(160deg, #28292a 0%, #151618 38%, #0c0c0d 82%)",
            borderColor: "var(--line-strong)",
          }}
          initial={{ x: 24, scale: 0.98 }}
          animate={{ x: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 flex min-h-[224px] flex-col justify-between overflow-hidden border-b p-6 sm:p-8 text-[#f6f6ec]"
        >
          <svg
            viewBox="0 0 500 180"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
            fill="none"
          >
            <path d="M0 44 H140 L170 74 H500" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <path d="M0 132 H260 L290 102 H500" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <path d="M0 44 H140 L170 74 H500" stroke="#d9f747" strokeWidth="1.8" pathLength="1" className="pcb-pulse" />
          </svg>

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#a6a7ab]">
              // {activeNode.label} · {activeIdx + 1}/4
            </span>
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: "#d9f747", boxShadow: "0 0 10px #d9f747" }}
            />
          </div>

          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 my-3"
          >
            <div className="font-mono-tech text-5xl sm:text-6xl font-medium tracking-[-0.04em] text-[#d9f747] tabular-nums leading-none">
              {activeNode.value}
            </div>
            <p className="mt-2 text-sm text-[#e7e6de] font-medium">{activeNode.metricTitle}</p>
            <p className="text-xs font-mono-tech text-[#9a9b9f]">{activeNode.sub}</p>
          </motion.div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i + 1) % NODES.length)}
              className="rounded-full bg-[#d9f747] px-4 py-1.5 text-[12.5px] font-semibold text-[#14120c] transition-all hover:bg-[#e5ff64] active:scale-[0.97]"
            >
              Next metric
            </button>
            <Link
              href="/#impact-map"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-[12.5px] font-medium text-white/90 hover:border-[#d9f747] hover:text-[#d9f747] transition-colors"
            >
              <Play className="h-3 w-3 fill-current" /> Impact map
            </Link>
          </div>
        </motion.div>

        {/* BOTTOM-RIGHT PANEL: Theme-aware Editorial Plate */}
        <motion.div
          style={{ x: rightX, y: rightY, background: "var(--stone)", color: "var(--stone-ink)" }}
          initial={{ x: 24, scale: 0.98 }}
          animate={{ x: 0, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 flex min-h-[286px] flex-col justify-between overflow-hidden p-6 sm:p-9 transition-colors duration-300"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none select-none relative mb-3"
          >
            <span
              className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.05em] text-transparent"
              style={{ WebkitTextStroke: "1px color-mix(in srgb, var(--stone-ink) 28%, transparent)" }}
            >
              LINPACK
            </span>
            <span className="absolute left-0 top-1 h-2 w-2 border border-[#e96621] bg-white" />
            <span className="absolute left-[138px] bottom-2 h-2 w-2 border border-[#e96621] bg-white" />
          </motion.div>

          <h1 className="prix-h1 max-w-lg" style={{ color: "var(--stone-ink)" }}>
            Math &amp; computing, built{" "}
            <span className="prix-em" style={{ color: "var(--green)" }}>together</span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={SITE.joinFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#22241f] px-6 py-3 text-[14.5px] font-semibold text-white transition-all hover:bg-[#d9f747] hover:text-[#14120c] active:scale-[0.97]"
            >
              Join LINPACK
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/#about"
              className="inline-flex items-center rounded-full border px-5 py-3 text-[14px] font-medium transition-colors"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              How it works
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
