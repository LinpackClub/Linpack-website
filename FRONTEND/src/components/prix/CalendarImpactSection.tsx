"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, Cpu, Sparkles, Terminal } from "lucide-react";
import { CALENDAR_EVENTS, type CalendarEvent } from "@/data/club";
import { MONTHS, QUICK_JUMPS } from "./calendar/calendarData";
import { CalendarGrid } from "./calendar/CalendarGrid";
import { CalendarAgenda } from "./calendar/CalendarAgenda";
import { CalendarSelectedCard } from "./calendar/CalendarSelectedCard";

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
      result.push({ day: d, events: CALENDAR_EVENTS.filter((e) => e.date === `${viewYear}-${mm}-${dd}`) });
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
    const match = CALENDAR_EVENTS.find((e) => e.date.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`));
    if (match) setSelected(match);
  };

  return (
    <section id="events" className="scroll-mt-24 py-20 sm:py-24 transition-colors duration-300" style={{ background: "var(--paper)" }}>
      <div className="wrap">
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

        <div className="mb-5 flex flex-col gap-4 rounded-t-[16px] border px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between" style={{ borderColor: "var(--line-strong)", background: "var(--wash)" }}>
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month" className="flex h-9 w-9 items-center justify-center rounded-full border" style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}>
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month" className="flex h-9 w-9 items-center justify-center rounded-full border" style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}>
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
                  className={`min-h-[36px] rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-medium transition-colors whitespace-nowrap ${active ? "border-[#bfdc2a] bg-[#d9f747] text-[#14120c]" : ""}`}
                  style={!active ? { borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--soft)" } : undefined}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>

        <CalendarGrid cells={cells} selectedId={selected?.id ?? null} onSelect={setSelected} />
        <CalendarAgenda monthEvents={monthEvents} viewMonth={viewMonth} viewYear={viewYear} selectedId={selected?.id ?? null} onSelect={setSelected} />
        <CalendarSelectedCard selected={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
