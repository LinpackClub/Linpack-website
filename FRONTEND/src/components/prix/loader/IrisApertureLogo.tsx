"use client";

import { motion } from "framer-motion";
import { SITE } from "@/data/club";

const CIRCUMFERENCE = 2 * Math.PI * 66;

interface IrisApertureLogoProps {
  progress: number;
  isOpening: boolean;
}

export function IrisApertureLogo({ progress, isOpening }: IrisApertureLogoProps) {
  const dashOffset = CIRCUMFERENCE * (1 - progress / 100);

  return (
    <div className="my-auto flex flex-col items-center">
      <div className="relative flex h-44 w-44 items-center justify-center">
        <svg viewBox="0 0 160 160" className="reel-ring-spin absolute inset-0 h-full w-full opacity-55" fill="none" aria-hidden="true">
          <circle cx="80" cy="80" r="76" stroke="rgba(255,255,255,0.22)" strokeWidth="4" strokeDasharray="1 9" />
        </svg>

        <svg viewBox="0 0 148 148" className="absolute inset-0 h-full w-full -rotate-90 p-1.5" fill="none" aria-hidden="true">
          <circle cx="74" cy="74" r="66" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <circle
            cx="74"
            cy="74"
            r="66"
            stroke="#d9f747"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 80ms linear", filter: "drop-shadow(0 0 6px rgba(217,247,71,0.55))" }}
          />
        </svg>

        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.22, 0.45, 0.22] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-24 w-24 rounded-full border border-[#d9f747]/35"
        />

        <motion.img
          src={SITE.logo}
          alt="LINPACK Club"
          initial={{ opacity: 0, scale: 0.42, filter: "blur(14px)" }}
          animate={{ opacity: 1, scale: isOpening ? 1.18 : 1, filter: "blur(0px)" }}
          transition={{
            opacity: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            filter: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          className="relative h-20 w-20 sm:h-22 sm:w-22 object-contain drop-shadow-[0_0_24px_rgba(33,158,188,0.65)]"
        />
      </div>

      <div className="mt-7 overflow-hidden">
        <motion.h1
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-2xl sm:text-[30px] font-medium uppercase tracking-[0.36em] pl-[0.36em] text-white"
        >
          {SITE.name}
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.32 }}
        className="mt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-white/40"
      >
        {SITE.institution} · Est. 2023
      </motion.p>
    </div>
  );
}
