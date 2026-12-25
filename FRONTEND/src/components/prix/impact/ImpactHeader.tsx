"use client";

import { motion } from "framer-motion";
import { Code2, GitBranch, Github, ShieldCheck } from "lucide-react";

interface ImpactHeaderProps {
  paused: boolean;
}

export function ImpactHeader({ paused }: ImpactHeaderProps) {
  return (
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

      <p
        className="inline-flex items-center gap-2 font-mono-tech text-[12px] mb-4"
        style={{ color: "var(--muted)" }}
      >
        <GitBranch className="h-3.5 w-3.5" style={{ color: "var(--plum)" }} />
        <span>Impact map · LINPACK Model #04</span>
      </p>

      <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
        Follow the{" "}
        <span
          className="prix-em relative inline-block"
          style={{ color: "var(--green-stroke)" }}
        >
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
  );
}
