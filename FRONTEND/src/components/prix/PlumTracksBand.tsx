"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WaveFromPlum, WaveToPlum } from "@/components/PrixMarks";
import { TRACK_CARDS, type TrackCardData } from "./tracks/tracksData";
import { TrackMicroDiagram } from "./tracks/TrackMicroDiagram";

function InteractiveTrackCard({ card, idx }: { card: TrackCardData; idx: number }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setSpot({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, active: true });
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: spot.active ? 1 : 0, background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(217,247,71,0.14), transparent 70%)` }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#c7b0cd]">{card.index} · Track</span>
          <TrackMicroDiagram type={card.diagram} />
        </div>
        <h3 className="mt-4 font-display text-[1.45rem] sm:text-3xl font-medium tracking-[-0.03em] leading-[1.25] text-[#fdf8ff]">
          {card.titleBefore}
          <span className={`tag-pill mx-0.5 whitespace-nowrap ${card.tagClass}`}>{card.tag}</span>
          {card.titleAfter}
        </h3>
        <p className="mt-4 text-[15px] leading-relaxed text-[#d8c8dc]">{card.body}</p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#553550] pt-5">
        <div className="flex flex-wrap gap-2">
          {card.chips.map((c) => (<span key={c} className="code-chip">{c}</span>))}
        </div>
        <Link href={card.href} className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#d9f747] hover:underline">
          Explore <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export function PlumTracksBand() {
  return (
    <div id="tracks" className="scroll-mt-20">
      <WaveToPlum />
      <section className="relative overflow-x-clip bg-[#2b152e] dot-matrix-plum py-20 sm:py-24 text-[#fdf8ff]">
        <div className="wrap">
          <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="prix-eyebrow text-[#d9f747] block mb-3">Club Tracks</span>
              <h2 className="prix-h2 text-[#fdf8ff]">
                What does <span className="prix-em text-[#d9f747]">LINPACK build?</span>
              </h2>
            </div>
            <p className="max-w-sm text-[15.5px] leading-relaxed text-[#d8c8dc]">
              Four hands-on tracks engineered to turn curiosity into technical fluency, publications, and campus momentum.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRACK_CARDS.map((card, i) => (<InteractiveTrackCard key={card.index} card={card} idx={i} />))}
          </div>
        </div>
      </section>
      <WaveFromPlum />
    </div>
  );
}
