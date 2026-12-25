"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { SITE } from "@/data/club";

/** Theme-aware wave divider transitioning from --paper into deep plum --plum-dark */
export function WaveToPlum() {
  return (
    <div
      className="relative w-full overflow-hidden leading-none"
      style={{ backgroundColor: "var(--paper)" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-[54px] sm:h-[78px] md:h-[96px] w-full">
        <path
          d="M0,56 C180,108 380,8 610,58 C860,112 1080,14 1280,52 C1360,67 1410,60 1440,48 L1440,120 L0,120 Z"
          style={{ fill: "var(--pale)" }}
        />
        <path
          d="M0,74 C220,26 420,110 680,68 C920,30 1160,102 1440,62 L1440,120 L0,120 Z"
          fill="#62326e"
          opacity="0.35"
        />
        <path
          d="M0,84 C200,48 450,116 740,78 C1000,44 1210,108 1440,74 L1440,120 L0,120 Z"
          style={{ fill: "var(--plum-dark)" }}
        />
      </svg>
    </div>
  );
}

/** Theme-aware wave divider returning from deep plum --plum-dark into --paper */
export function WaveFromPlum() {
  return (
    <div
      className="relative w-full overflow-hidden leading-none"
      style={{ backgroundColor: "var(--plum-dark)" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="block h-[50px] sm:h-[72px] md:h-[88px] w-full">
        <path
          d="M0,48 C220,96 460,12 720,58 C960,100 1200,22 1440,56 L1440,110 L0,110 Z"
          fill="#6a3b75"
          opacity="0.45"
        />
        <path
          d="M0,66 C260,20 520,102 790,62 C1040,26 1260,92 1440,54 L1440,110 L0,110 Z"
          style={{ fill: "var(--paper)" }}
        />
      </svg>
    </div>
  );
}

/** Animated horizontal PCB circuit-trace divider */
export function CircuitSeparator() {
  return (
    <div className="wrap py-8" aria-hidden="true">
      <svg viewBox="0 0 1200 48" className="w-full h-12 overflow-visible" fill="none">
        <path d="M0 24 H480 L504 10 H560 L584 24" style={{ stroke: "var(--line-strong)" }} strokeWidth="1.5" />
        <path d="M1200 24 H720 L696 38 H640 L616 24" style={{ stroke: "var(--line-strong)" }} strokeWidth="1.5" />
        <path d="M0 24 H480 L504 10 H560 L584 24" style={{ stroke: "var(--plum)" }} strokeWidth="2" pathLength="1" className="pcb-pulse" />
        <path d="M1200 24 H720 L696 38 H640 L616 24" style={{ stroke: "var(--green-stroke)" }} strokeWidth="2" pathLength="1" className="pcb-pulse-reverse" />
        <circle cx="600" cy="24" r="14" fill="#d9f747" opacity="0.35" className="ping-ring" style={{ transformOrigin: "600px 24px" }} />
        <rect x="591" y="15" width="18" height="18" rx="4" transform="rotate(45 600 24)" fill="#30152f" stroke="#d9f747" strokeWidth="2" />
        <circle cx="600" cy="24" r="3" fill="#d9f747" />
      </svg>
    </div>
  );
}

/** Persistent bottom-right floating action button (hidden on mobile to avoid covering controls) */
export function FloatingFab() {
  return (
    <Link
      href="/#ask"
      aria-label="Ask LINPACK"
      className="reel-fab group hidden md:flex fixed bottom-6 right-6 z-40 h-[62px] w-[62px] items-center justify-center rounded-full border border-white/15 bg-[#101014]/90 text-white shadow-[0_14px_34px_rgba(24,14,30,0.28)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-[#d9f747] hover:text-[#101014] hover:border-[#bfdc2a]"
    >
      <svg viewBox="0 0 100 100" className="reel-ring-spin absolute inset-0 h-full w-full p-1">
        <defs>
          <path id="fabCircle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
        </defs>
        <text fill="currentColor" fontSize="10.2" fontFamily="IBM Plex Mono, monospace" letterSpacing="2.4">
          <textPath href="#fabCircle">ASK LINPACK • EXPLORE •</textPath>
        </text>
      </svg>
      <span className="relative flex items-center justify-center">
        <img src={SITE.logo} alt="" className="h-5 w-5 object-contain transition-opacity group-hover:opacity-0" />
        <Play className="absolute h-4 w-4 fill-current opacity-0 transition-opacity group-hover:opacity-100" />
      </span>
      <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[#d9f747] border-2 border-[#101014]" />
    </Link>
  );
}
