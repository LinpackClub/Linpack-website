"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_EVENTS, SITE } from "@/data/club";

const FILTERS = ["All", "Competition", "Educational", "Entertainment"] as const;

export default function GalleryPage() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const filtered =
    active === "All"
      ? GALLERY_EVENTS
      : GALLERY_EVENTS.filter((e) => e.category === active);

  return (
    <div className="pt-12 pb-24 dot-matrix-light transition-colors duration-300" style={{ background: "var(--paper)" }}>
      <div className="wrap">
        <div className="mb-10 border-b pb-10" style={{ borderColor: "var(--line)" }}>
          <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>
            Event Archive · Official Photos
          </span>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h1 className="prix-h1" style={{ color: "var(--ink)" }}>
              Event{" "}
              <span className="lime-highlight prix-em">
                gallery.
              </span>
            </h1>
            <p className="max-w-sm text-[15px] leading-relaxed" style={{ color: "var(--soft)" }}>
              Every flagship edition, workshop, and campus showcase — documented with real photography from {SITE.fullName}.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const selected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  className={`rounded-full border px-4 py-2 font-mono-tech text-[11px] font-medium transition-all ${
                    selected ? "bg-[#d9f747] border-[#bfdc2a] text-[#14120c]" : ""
                  }`}
                  style={
                    !selected
                      ? { borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--soft)" }
                      : undefined
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-12">
          {filtered.map((ev) => (
            <article
              key={ev.id}
              id={ev.slug}
              className="scroll-mt-24 border p-6 sm:p-8 shadow-[0_14px_38px_rgba(0,0,0,0.08)]"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-8">
                <div className="lg:col-span-7 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase">
                    <span style={{ color: "var(--muted)" }}>{ev.id}</span>
                    <span className="rounded-sm bg-[#d9f747] px-2 py-0.5 font-semibold text-[#261029]">
                      {ev.category}
                    </span>
                    <span style={{ color: "var(--muted)" }}>{ev.date}</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em]" style={{ color: "var(--ink)" }}>
                    {ev.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed max-w-2xl" style={{ color: "var(--soft)" }}>
                    {ev.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {ev.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[13.5px]" style={{ color: "var(--ink)" }}>
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#228a56]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-fit border p-5" style={{ borderColor: "var(--line)", background: "var(--wash)" }}>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] mb-1" style={{ color: "var(--muted)" }}>Attendance</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{ev.participants}</p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] mb-1" style={{ color: "var(--muted)" }}>Duration</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{ev.duration}</p>
                  </div>
                  <div className="col-span-2 border-t pt-3" style={{ borderColor: "var(--line)" }}>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] mb-1" style={{ color: "var(--muted)" }}>Venue</p>
                    <p className="text-sm" style={{ color: "var(--ink)" }}>{ev.venue}</p>
                  </div>
                  {ev.extraStat && (
                    <div className="col-span-2 border-t pt-3" style={{ borderColor: "var(--line)" }}>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] mb-1" style={{ color: "var(--muted)" }}>Highlight</p>
                      <p className="text-sm font-semibold" style={{ color: "var(--green-stroke)" }}>{ev.extraStat}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 overflow-x-clip">
                {ev.photos.map((src, i) => (
                  <motion.div
                    key={src}
                    initial={{
                      opacity: 0,
                      x: i % 4 === 0 ? -34 : i % 4 === 3 ? 34 : 0,
                      scale: 0.82,
                    }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.55, delay: (i % 4) * 0.06, type: "spring", stiffness: 220, damping: 24 }}
                    className="group relative aspect-[4/3] overflow-hidden border"
                    style={{ borderColor: "var(--line)", background: "var(--wash)" }}
                  >
                    <img
                      src={src}
                      alt={`${ev.title} photo ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                  </motion.div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-t pt-10" style={{ borderColor: "var(--line)" }}>
          <p className="text-xl font-medium" style={{ color: "var(--ink)" }}>
            Want to be part of our next event?
          </p>
          <a
            href={SITE.joinFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-[9px] bg-[#d9f747] px-6 py-3 text-sm font-semibold text-[#14120c] hover:bg-[#e7ff66] transition-colors"
          >
            Join LINPACK Club <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
