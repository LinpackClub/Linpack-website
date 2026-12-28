"use client";

import type { CalendarEvent } from "@/data/club";
import { WEEKDAYS } from "./calendarData";

interface CalendarGridProps {
  cells: Array<{ day: number | null; events: CalendarEvent[] }>;
  selectedId: string | null;
  onSelect: (ev: CalendarEvent) => void;
}

export function CalendarGrid({ cells, selectedId, onSelect }: CalendarGridProps) {
  return (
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
          const isSelected = Boolean(ev && selectedId === ev.id);
          return (
            <div
              key={idx}
              onClick={() => ev && onSelect(ev)}
              role={ev ? "button" : undefined}
              tabIndex={ev ? 0 : undefined}
              onKeyDown={(e) => {
                if (ev && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onSelect(ev);
                }
              }}
              className={`min-h-[112px] border-r border-b p-3 transition-colors last:border-r-0 ${ev ? "cursor-pointer" : ""}`}
              style={{
                borderColor: "var(--line)",
                background: ev ? (isSelected ? "rgba(217,247,71,0.32)" : "var(--wash)") : "var(--card)",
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
                  <p className="text-[13px] font-semibold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>{ev.title}</p>
                  <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em]" style={{ color: "var(--muted)" }}>{ev.category}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
