"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/club";

/**
 * Palomino-inspired monumental scroll-linked closing band:
 * Giant staggered 3-line display headline gently narrows & scales as you scroll
 * toward the harbor footer, paired with our real LINPACK emblem.
 */
export function PalominoScrollCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.5, 1], [-36, 0, 22]);
  const rightX = useTransform(scrollYProgress, [0, 0.5, 1], [36, 0, -22]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.96]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0e0c14] pt-28 pb-24 sm:pt-36 sm:pb-32 text-white"
    >
      {/* Smooth top wave seamlessly entering from --wash */}
      <div className="absolute inset-x-0 top-0 leading-none overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none" className="block h-[28px] sm:h-[44px] w-full">
          <path d="M0,20 Q720,66 1440,20 L1440,0 L0,0 Z" style={{ fill: "var(--wash)" }} />
        </svg>
      </div>
      {/* Ambient soft lime/plum glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #763984 0%, #d9f747 45%, transparent 72%)" }}
      />

      <motion.div style={{ scale }} className="wrap relative z-10 text-center">
        <div className="mb-8 inline-flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9f747]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/65">
            {SITE.institution} · {SITE.year}
          </span>
        </div>

        <Link
          href={SITE.joinFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group block select-none"
        >
          <motion.span
            style={{ x: leftX }}
            className="block font-display text-[clamp(2.8rem,9.2vw,8.2rem)] font-semibold uppercase leading-[0.9] tracking-[-0.045em] text-white"
          >
            Let&apos;s Build
          </motion.span>
          <span className="block font-editorial text-[clamp(2.8rem,9vw,8rem)] leading-[0.96] tracking-[-0.03em] text-[#d9f747]">
            Something
          </span>
          <motion.span
            style={{ x: rightX }}
            className="inline-flex items-center gap-3 sm:gap-5 font-display text-[clamp(2.8rem,9.2vw,8.2rem)] font-semibold uppercase leading-[0.9] tracking-[-0.045em] text-white"
          >
            Iconic.
            <ArrowUpRight className="h-[0.65em] w-[0.65em] stroke-[1.6] text-[#d9f747] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2" />
          </motion.span>
        </Link>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/45">
          <span>Workshops</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span>Hackathons</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span>Research</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span>Membership</span>
        </div>
      </motion.div>
    </section>
  );
}
