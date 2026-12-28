"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { CalendarEvent } from "@/data/club";

interface CalendarSelectedCardProps {
  selected: CalendarEvent | null;
  onClose: () => void;
}

export function CalendarSelectedCard({ selected, onClose }: CalendarSelectedCardProps) {
  return (
    <AnimatePresence mode="wait">
      {selected && (
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25 }}
          className="mt-6 border p-6 sm:p-8 shadow-[0_18px_46px_rgba(0,0,0,0.08)]"
          style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-sm bg-[#d9f747] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold uppercase text-[#261029]">
                  {selected.status}
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em]" style={{ color: "var(--muted)" }}>
                  {selected.category}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em]" style={{ color: "var(--ink)" }}>
                {selected.title}
              </h3>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--soft)" }}>
                {selected.summary}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={selected.gallerySlug ? `/gallery#${selected.gallerySlug}` : "/gallery"}
                  className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#d9f747] px-4 py-2.5 text-xs font-semibold text-[#14120c] hover:bg-[#e7ff66] transition-colors"
                >
                  View photos &amp; details <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[9px] border px-4 py-2.5 text-xs font-medium transition-colors"
                  style={{ borderColor: "var(--line-strong)", color: "var(--soft)" }}
                >
                  Close
                </button>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="aspect-[4/3] overflow-hidden border transform-gpu [backface-visibility:hidden]" style={{ borderColor: "var(--line)", background: "var(--wash)" }}>
                <img src={selected.image} alt={selected.title} decoding="async" className="h-full w-full object-cover transform-gpu [backface-visibility:hidden]" />
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-row flex-wrap lg:flex-col gap-5 lg:items-end lg:text-right">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>Date</p>
                <p className="font-display text-base font-semibold tabular-nums" style={{ color: "var(--ink)" }}>{selected.date}</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>Time</p>
                <p className="font-display text-base font-semibold" style={{ color: "var(--ink)" }}>{selected.time}</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>Venue</p>
                <p className="text-sm" style={{ color: "var(--soft)" }}>{selected.venue}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
