"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WaveFromPlum, WaveToPlum } from "@/components/PrixMarks";

interface TrackCardData {
  index: string;
  tagClass: string;
  tag: string;
  titleBefore: string;
  titleAfter: string;
  body: string;
  chips: string[];
  href: string;
  diagram: "wave" | "latex" | "orbit" | "bars";
}

const TRACK_CARDS: TrackCardData[] = [
  {
    index: "01",
    tagClass: "citron",
    tag: "Computation",
    titleBefore: "Master ",
    titleAfter: " from scratch.",
    body: "Move beyond classroom theory into matrix algebra, plotting, Simulink modeling, and numerical problem solving.",
    chips: ["matlab", "simulink", "linear-algebra", "plotting"],
    href: "/resources",
    diagram: "wave",
  },
  {
    index: "02",
    tagClass: "peach",
    tag: "Overleaf & LaTeX",
    titleBefore: "Typeset ",
    titleAfter: " that stands out.",
    body: "Build IEEE & ACM conference papers, Beamer slides, and BibTeX bibliographies without wrestling formatting bugs.",
    chips: ["overleaf", "latex", "ieee-template", "bibtex"],
    href: "/resources",
    diagram: "latex",
  },
  {
    index: "03",
    tagClass: "framed",
    tag: "Hackathons",
    titleBefore: "Ship fast at ",
    titleAfter: " sprints.",
    body: "Online idea screening followed by full-day live prototyping across Hack Matrix and MatlabVerse with jury demos.",
    chips: ["hack-matrix", "matlabverse", "prototyping", "e-certs"],
    href: "/gallery",
    diagram: "orbit",
  },
  {
    index: "04",
    tagClass: "citron",
    tag: "Research",
    titleBefore: "Explore ",
    titleAfter: " in the wild.",
    body: "Six applied tracks covering Signal Processing, Computer Vision, Robotics, AI Control Systems, Green Tech, and Cloud Academia.",
    chips: ["signals", "vision", "robotics", "hydrogen"],
    href: "/resources#research",
    diagram: "bars",
  },
];

function MicroDiagram({ type }: { type: TrackCardData["diagram"] }) {
  if (type === "wave") {
    return (
      <svg viewBox="0 0 120 38" className="h-9 w-28 overflow-visible" fill="none" aria-hidden="true">
        <path
          d="M0 19 Q 15 2, 30 19 T 60 19 T 90 19 T 120 19"
          stroke="#553550"
          strokeWidth="1.5"
        />
        <path
          d="M0 19 Q 15 2, 30 19 T 60 19 T 90 19 T 120 19"
          stroke="#d9f747"
          strokeWidth="2.2"
          pathLength="1"
          className="pcb-pulse"
        />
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

function InteractiveTrackCard({ card, idx }: { card: TrackCardData; idx: number }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: idx % 2 === 0 ? -64 : 64, scale: 0.92, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
      whileInView={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay: (idx % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="group relative overflow-hidden flex flex-col justify-between gap-7 border border-[#553550] bg-[#361b3a]/70 p-7 sm:p-9 transition-all duration-300 hover:-translate-y-1 hover:border-[#d9f747]/65"
    >
      {/* Live mouse-tracking spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(217,247,71,0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#c7b0cd]">
            {card.index} · Track
          </span>
          <MicroDiagram type={card.diagram} />
        </div>

        <h3 className="mt-4 font-display text-[1.45rem] sm:text-3xl font-medium tracking-[-0.03em] leading-[1.25] text-[#fdf8ff]">
          {card.titleBefore}
          <span className={`tag-pill mx-0.5 whitespace-nowrap ${card.tagClass}`}>{card.tag}</span>
          {card.titleAfter}
        </h3>
        <p className="mt-4 text-[15px] leading-relaxed text-[#d8c8dc]">
          {card.body}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#553550] pt-5">
        <div className="flex flex-wrap gap-2">
          {card.chips.map((c) => (
            <span key={c} className="code-chip">
              {c}
            </span>
          ))}
        </div>
        <Link
          href={card.href}
          className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#d9f747] hover:underline"
        >
          Explore <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

/** Deep plum #2b152e Features/Tracks band with mouse-tracked spotlights & live SVG diagrams */
export function PlumTracksBand() {
  return (
    <div id="tracks" className="scroll-mt-20">
      <WaveToPlum />

      <section className="relative overflow-x-clip bg-[#2b152e] dot-matrix-plum py-20 sm:py-24 text-[#fdf8ff]">
        <div className="wrap">
          <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="prix-eyebrow text-[#d9f747] block mb-3">
                Club Tracks
              </span>
              <h2 className="prix-h2 text-[#fdf8ff]">
                What does{" "}
                <span className="prix-em text-[#d9f747]">LINPACK build?</span>
              </h2>
            </div>
            <p className="max-w-sm text-[15.5px] leading-relaxed text-[#d8c8dc]">
              Four hands-on tracks engineered to turn curiosity into technical fluency, publications, and campus momentum.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRACK_CARDS.map((card, i) => (
              <InteractiveTrackCard key={card.index} card={card} idx={i} />
            ))}
          </div>
        </div>
      </section>

      <WaveFromPlum />
    </div>
  );
}
