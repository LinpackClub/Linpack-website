"use client";

import { motion } from "framer-motion";
import type { TrackCardData } from "./tracksData";

export function TrackMicroDiagram({ type }: { type: TrackCardData["diagram"] }) {
  if (type === "wave") {
    return (
      <svg viewBox="0 0 120 38" className="h-9 w-28 overflow-visible" fill="none" aria-hidden="true">
        <path d="M0 19 Q 15 2, 30 19 T 60 19 T 90 19 T 120 19" stroke="#553550" strokeWidth="1.5" />
        <path d="M0 19 Q 15 2, 30 19 T 60 19 T 90 19 T 120 19" stroke="#d9f747" strokeWidth="2.2" pathLength="1" className="pcb-pulse" />
      </svg>
    );
  }
  if (type === "latex") {
    return (
      <div className="flex flex-col gap-1.5 w-24" aria-hidden="true">
        <motion.span animate={{ width: ["40%", "95%", "65%"] }} transition={{ duration: 3.2, repeat: Infinity }} className="h-1.5 rounded-full bg-[#ffad82]/80" />
        <motion.span animate={{ width: ["80%", "50%", "90%"] }} transition={{ duration: 2.8, repeat: Infinity }} className="h-1.5 rounded-full bg-white/35" />
        <motion.span animate={{ width: ["60%", "100%", "45%"] }} transition={{ duration: 3.6, repeat: Infinity }} className="h-1.5 rounded-full bg-[#d9f747]/70" />
      </div>
    );
  }
  if (type === "orbit") {
    return (
      <svg viewBox="0 0 44 44" className="h-10 w-10 overflow-visible" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="16" stroke="#553550" strokeDasharray="3 3" />
        <circle cx="22" cy="22" r="5" fill="#d9f747" />
        <g className="reel-ring-spin" style={{ transformOrigin: "22px 22px" }}>
          <circle cx="38" cy="22" r="3" fill="#ffad82" />
        </g>
      </svg>
    );
  }
  return (
    <div className="flex h-9 items-end gap-1.5" aria-hidden="true">
      {[0.35, 0.75, 0.5, 0.95, 0.6, 0.8].map((h, i) => (
        <motion.span
          key={i}
          animate={{ scaleY: [0.3, h, 0.4] }}
          transition={{ duration: 1.4 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-1.5 origin-bottom rounded-t-sm bg-[#d9f747]"
        />
      ))}
    </div>
  );
}
