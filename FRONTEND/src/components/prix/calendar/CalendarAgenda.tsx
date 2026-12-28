"use client";

import { ArrowRight } from "lucide-react";
import type { CalendarEvent } from "@/data/club";
import { MONTHS } from "./calendarData";

interface CalendarAgendaProps {
  monthEvents: CalendarEvent[];
  viewMonth: number;
  viewYear: number;
  selectedId: string | null;
  onSelect: (ev: CalendarEvent) => void;
}

export function CalendarAgenda({
  monthEvents,
  viewMonth,
  viewYear,
  selectedId,
  onSelect,
}: CalendarAgendaProps) {
  return (
    <div className="lg:hidden border-x border-b divide-y" style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}>
      {monthEvents.length === 0 ? (
        <p className="p-6 text-center text-sm" style={{ color: "var(--muted)" }}>
          No scheduled events in {MONTHS[viewMonth]} {viewYear}. Try one of the quick-jump pills above.
        </p>
      ) : (
        monthEvents.map((ev) => (
          <button
            key={ev.id}
            type="button"
            onClick={() => onSelect(ev)}
            className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors"
            style={{
              borderColor: "var(--line)",
              background: selectedId === ev.id ? "rgba(217,247,71,0.18)" : "var(--card)",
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
  );
}
