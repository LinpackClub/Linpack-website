"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Link from "next/link";
import type { MotionValue } from "framer-motion";
import type { HeroNode } from "./heroNodes";

interface HeroReadoutCardProps {
  activeNode: HeroNode;
  activeIdx: number;
  totalNodes: number;
  rightX: MotionValue<number>;
  onNext: () => void;
}

export function HeroReadoutCard({
  activeNode,
  activeIdx,
  totalNodes,
  rightX,
  onNext,
}: HeroReadoutCardProps) {
  return (
    <motion.div
      style={{
        x: rightX,
        background:
          "linear-gradient(160deg, #28292a 0%, #151618 38%, #0c0c0d 82%)",
        borderColor: "rgba(255,255,255,0.1)",
      }}
      initial={{ x: 24, scale: 0.98 }}
      animate={{ x: 0, scale: 1 }}
      transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative lg:col-span-6 flex min-h-[224px] flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[36px] border p-6 sm:p-8 text-[#f6f6ec]"
    >
      <svg
        viewBox="0 0 500 180"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25 [mask-image:linear-gradient(90deg,transparent_45%,black_75%)]"
        fill="none"
      >
        <path
          d="M0 44 H140 L170 74 H500"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1"
        />
        <path
          d="M0 132 H260 L290 102 H500"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1"
        />
        <path
          d="M0 44 H140 L170 74 H500"
          stroke="#d9f747"
          strokeWidth="1.8"
          pathLength="1"
          className="pcb-pulse"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#a6a7ab]">
          // {activeNode.label} · {activeIdx + 1}/{totalNodes}
        </span>
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{
            backgroundColor: "#d9f747",
            boxShadow: "0 0 10px #d9f747",
          }}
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
        <p className="mt-2 text-sm text-[#e7e6de] font-medium">
          {activeNode.metricTitle}
        </p>
        <p className="text-xs font-mono-tech text-[#9a9b9f]">
          {activeNode.sub}
        </p>
      </motion.div>

      <div className="relative z-10 flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[36px] items-center rounded-full bg-[#d9f747] px-4 py-1.5 text-[12.5px] font-semibold text-[#14120c] transition-all hover:bg-[#e5ff64] active:scale-[0.97]"
        >
          Next metric
        </button>
        <Link
          href="/#events"
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-[12.5px] font-medium text-white/90 hover:border-[#d9f747] hover:text-[#d9f747] transition-colors"
        >
          <Play className="h-3 w-3 fill-current" /> Explore events
        </Link>
      </div>
    </motion.div>
  );
}
