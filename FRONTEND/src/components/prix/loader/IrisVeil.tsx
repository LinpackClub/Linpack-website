"use client";

import { motion } from "framer-motion";

interface IrisVeilProps {
  isOpening: boolean;
}

export function IrisVeil({ isOpening }: IrisVeilProps) {
  return (
    <svg
      className="pointer-events-none fixed inset-0 h-full w-full"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <mask id="linpackIrisMask">
          <rect width="1000" height="1000" fill="white" />
          <motion.circle
            cx="500"
            cy="500"
            initial={{ r: 0 }}
            animate={{ r: isOpening ? 960 : 0 }}
            transition={{ duration: 0.96, ease: [0.76, 0, 0.24, 1] }}
            fill="black"
          />
        </mask>
      </defs>

      <rect width="1000" height="1000" fill="#050507" mask="url(#linpackIrisMask)" />

      <g mask="url(#linpackIrisMask)" stroke="rgba(255,255,255,0.045)" strokeWidth="1" fill="none">
        <circle cx="500" cy="500" r="190" />
        <circle cx="500" cy="500" r="320" />
        <line x1="500" y1="0" x2="500" y2="1000" />
        <line x1="0" y1="500" x2="1000" y2="500" />
      </g>

      <motion.circle
        cx="500"
        cy="500"
        fill="none"
        stroke="#d9f747"
        initial={{ r: 0, opacity: 0, strokeWidth: 3 }}
        animate={{
          r: isOpening ? 960 : 0,
          opacity: isOpening ? [0.95, 0.55, 0] : 0,
          strokeWidth: isOpening ? 1.8 : 3,
        }}
        transition={{ duration: 0.96, ease: [0.76, 0, 0.24, 1] }}
      />
    </svg>
  );
}
