"use client";

import { motion, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SITE } from "@/data/club";

interface HeroTitlePlateProps {
  rightX: MotionValue<number>;
  rightY: MotionValue<number>;
}

export function HeroTitlePlate({ rightX, rightY }: HeroTitlePlateProps) {
  return (
    <motion.div
      style={{
        x: rightX,
        y: rightY,
        background: "var(--stone)",
        color: "var(--stone-ink)",
      }}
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
          style={{
            WebkitTextStroke:
              "1px color-mix(in srgb, var(--stone-ink) 28%, transparent)",
          }}
        >
          LINPACK
        </span>
        <span className="absolute left-0 top-1 h-2 w-2 border border-[#e96621] bg-white" />
        <span className="absolute left-[138px] bottom-2 h-2 w-2 border border-[#e96621] bg-white" />
      </motion.div>

      <h1 className="prix-h1 max-w-lg" style={{ color: "var(--stone-ink)" }}>
        Math &amp; computing, built{" "}
        <span className="prix-em" style={{ color: "var(--green)" }}>
          together
        </span>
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
          style={{
            borderColor: "var(--line-strong)",
            background: "var(--card)",
            color: "var(--ink)",
          }}
        >
          How it works
        </Link>
      </div>
    </motion.div>
  );
}
