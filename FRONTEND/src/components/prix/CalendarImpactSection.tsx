"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Cpu, Sparkles, Terminal } from "lucide-react";
import { CALENDAR_EVENTS, type CalendarEvent } from "@/data/club";

const MONTHS = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
];
const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const QUICK_JUMPS = [
  { label: "Sep 2026", year: 2026, month: 8 },
  { label: "Apr 2026", year: 2026, month: 3 },
  { label: "Feb 2025", year: 2025, month: 1 },
  { label: "Sep 2023", year: 2023, month: 8 },
];

/**
 * Light-mode interactive EVENTS Calendar inspired by Prix's Impact Map header:
 * floating tilted 3D squircle badges, hand-drawn green underline,
 * desktop 7-col grid, compact mobile agenda list (zero text truncation!),
 * and sharp crisp white Selected Event card with real LINPACK posters/photos.
 */
export function CalendarImpactSection() {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(8);
  const [selected, setSelected] = useState<CalendarEvent | null>(CALENDAR_EVENTS[0]);

  const monthEvents = useMemo(() => {
    const prefix = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}`;
    return CALENDAR_EVENTS.filter((e) => e.date.startsWith(prefix));
  }, [viewYear, viewMonth]);

  const cells = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const startOffset = (first.getDay() + 6) % 7;

    const result: Array<{ day: number | null; events: CalendarEvent[] }> = [];
    for (let i = 0; i < startOffset; i++) result.push({ day: null, events: [] });
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(viewMonth + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      const dateStr = `${viewYear}-${mm}-${dd}`;
      result.push({ day: d, events: CALENDAR_EVENTS.filter((e) => e.date === dateStr) });
    }
    while (result.length % 7 !== 0) result.push({ day: null, events: [] });
    return result;
  }, [viewYear, viewMonth]);

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const jumpTo = (year: number, month: number) => {
    setViewYear(year);
    setViewMonth(month);
    const match = CALENDAR_EVENTS.find((e) =>
      e.date.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`)
    );
    if (match) setSelected(match);
  };

  return (
    <section
      id="events"
      className="scroll-mt-24 py-20 sm:py-24 transition-colors duration-300"
      style={{ background: "var(--paper)" }}
    >
      <div className="wrap">
        {/* Centered Header with Prix tilted 3D squircle satellites */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            {[
              { bg: "#2b2134", rot: "-11deg", Icon: Terminal },
              { bg: "#11876b", rot: "8deg", Icon: Cpu },
              { bg: "#4869f4", rot: "-7deg", Icon: Calendar },
              { bg: "#e96621", rot: "12deg", Icon: Sparkles },
            ].map(({ bg, rot, Icon }, i) => (
              <span
                key={i}
                style={{ backgroundColor: bg, transform: `rotate(${rot})` }}
                className="flex h-10 w-10 items-center justify-center rounded-[27%] text-white shadow-[0_8px_18px_rgba(48,21,47,0.16)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 hover:scale-110"
              >
                <Icon className="h-4.5 w-4.5" />
              </span>
            ))}
          </div>

          <span className="prix-eyebrow mb-3" style={{ color: "var(--plum)" }}>LINPACK Club Schedule</span>
          <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
            Follow the{" "}
            <span className="prix-em relative inline-block" style={{ color: "var(--green-stroke)" }}>
              calendar.
              <svg viewBox="0 0 180 12" className="w-full h-3 absolute -bottom-1 left-0 overflow-visible" fill="none" aria-hidden="true">
                <path d="M2 8 Q90 2 178 9" style={{ stroke: "var(--green-stroke)" }} strokeWidth="2.4" strokeLinecap="round" pathLength="1" className="pen-stroke-animate" />
              </svg>
            </span>{" "}
            <span className="ml-1 inline-block rotate-[-2deg] rounded-[6px] bg-[#d9f747] px-2.5 py-0.5 font-mono-tech text-sm font-semibold align-middle text-[#261029]">
              2026
            </span>
          </h2>
          <p className="mt-4 max-w-md text-[15.5px]" style={{ color: "var(--soft)" }}>
            Discover upcoming workshops, competitions, talks, and flagship editions across the academic year.
          </p>
        </div>

        {/* Calendar Controls */}
        <div
          className="mb-5 flex flex-col gap-4 rounded-t-[16px] border px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between"
          style={{ borderColor: "var(--line-strong)", background: "var(--wash)" }}
        >
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="flex h-9 w-9 items-center justify-center rounded-full border"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="flex h-9 w-9 items-center justify-center rounded-full border"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <h3 className="ml-2 whitespace-nowrap font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] tabular-nums" style={{ color: "var(--ink)" }}>
              {MONTHS[viewMonth]} {viewYear}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            {QUICK_JUMPS.map((q) => {
              const active = viewYear === q.year && viewMonth === q.month;
              return (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => jumpTo(q.year, q.month)}
                  className={`min-h-[36px] rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-medium transition-colors whitespace-nowrap ${
                    active ? "border-[#bfdc2a] bg-[#d9f747] text-[#14120c]" : ""
                  }`}
                  style={
                    !active
                      ? { borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--soft)" }
                      : undefined
                  }
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop 7-Column Calendar Grid (lg+ so 768px tablet never truncates titles!) */}
        <div className="hidden lg:block border-x overflow-hidden" style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}>
          <div className="grid grid-cols-7 border-b" style={{ borderColor: "var(--line)", background: "var(--paper)" }}>
            {WEEKDAYS.map((wd) => (
              <div key={wd} className="py-2.5 px-3 font-mono-tech text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {cells.map((cell, idx) => {
              const ev = cell.events[0];
              const isSelected = Boolean(ev && selected?.id === ev.id);
              return (
                <div
                  key={idx}
                  onClick={() => ev && setSelected(ev)}
                  role={ev ? "button" : undefined}
                  tabIndex={ev ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (ev && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      setSelected(ev);
                    }
                  }}
                  className={`min-h-[112px] border-r border-b p-3 transition-colors last:border-r-0 ${
                    ev ? "cursor-pointer" : ""
                  }`}
                  style={{
                    borderColor: "var(--line)",
                    background: ev
                      ? isSelected
                        ? "rgba(217,247,71,0.32)"
                        : "var(--wash)"
                      : "var(--card)",
                  }}
                >
                  {cell.day !== null && (
                    <span className={`font-mono-tech text-[11px] tabular-nums ${ev ? "font-semibold" : "opacity-45"}`} style={{ color: "var(--ink)" }}>
                      {String(cell.day).padStart(2, "0")}
                    </span>
                  )}
                  {ev && (
                    <div className="mt-3 flex flex-col gap-1">
                      <span className="h-[2.5px] w-5 bg-[#d9f747]" />
                      <p className="text-[13px] font-semibold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
                        {ev.title}
                      </p>
                      <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em]" style={{ color: "var(--muted)" }}>
                        {ev.category}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Agenda List View (theme-aware, zero truncation!) */}
        <div
          className="lg:hidden border-x border-b divide-y"
          style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
        >
          {monthEvents.length === 0 ? (
            <p className="p-6 text-center text-sm" style={{ color: "var(--muted)" }}>
              No scheduled events in {MONTHS[viewMonth]} {viewYear}. Try one of the quick-jump pills above.
            </p>
          ) : (
            monthEvents.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelected(ev)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors"
                style={{
                  borderColor: "var(--line)",
                  background: selected?.id === ev.id ? "rgba(217,247,71,0.18)" : "var(--card)",
                  color: "var(--ink)",
                }}
              >
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--plum)" }}>
                    {ev.date} · {ev.category}
                  </span>
                  <p className="text-base font-semibold" style={{ color: "var(--ink)" }}>{ev.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0" style={{ color: "var(--ink)" }} />
              </button>
            ))
          )}
        </div>

        {/* Selected Event Panel */}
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
                      onClick={() => setSelected(null)}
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
      </div>
    </section>
  );
}
