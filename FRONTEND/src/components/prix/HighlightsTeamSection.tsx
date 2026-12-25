"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Zap } from "lucide-react";
import { GALLERY_EVENTS, TEAM } from "@/data/club";

/**
 * Theme-aware Flagship Editions & Leadership Team section with
 * Palomino clip-path image reveals & Prix featured card polarity flip!
 */
export function HighlightsTeamSection() {
  const featured = GALLERY_EVENTS[0];
  const others = GALLERY_EVENTS.slice(1, 4);

  return (
    <section
      className="py-20 sm:py-24 dot-matrix-light transition-colors duration-300"
      style={{ background: "var(--paper)" }}
    >
      <div className="wrap">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span
              className="inline-block rounded-sm border px-2.5 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] mb-4"
              style={{
                borderColor: "var(--line-strong)",
                background: "var(--card)",
                color: "var(--plum)",
              }}
            >
              02 · Event Archive
            </span>
            <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
              Flagship{" "}
              <span className="lime-highlight prix-em">editions</span>{" "}
              we built.
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex w-fit items-center gap-2 rounded-[9px] border px-5 py-2.5 text-sm font-semibold transition-colors"
            style={{
              borderColor: "var(--line-strong)",
              background: "var(--card)",
              color: "var(--ink)",
            }}
          >
            Open gallery (36 photos) <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Sharp-edged 1+3 card grid with dramatic LEFT / POP-OUT / RIGHT scroll choreography */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-4 overflow-x-clip">
          {/* Featured Card — glides in from LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -64, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={`/gallery#${featured.slug}`}
              className="group flex h-full flex-col justify-between border transition-transform duration-300 hover:-translate-y-1"
              style={{
                background: "var(--featured-bg)",
                borderColor: "var(--featured-border)",
                color: "var(--featured-ink)",
              }}
            >
              <div>
                <div
                  className="flex items-center justify-between border-b px-5 py-3"
                  style={{
                    background: "var(--featured-head)",
                    borderColor: "var(--featured-border)",
                  }}
                >
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] inline-flex items-center gap-1 rounded-sm bg-[#d9f747] px-2 py-0.5 font-semibold text-[#14120c]">
                    <Zap className="h-3 w-3 fill-current" /> Flagship
                  </span>
                  <span className="font-mono-tech text-[10px]" style={{ color: "var(--featured-sub)" }}>
                    {featured.date}
                  </span>
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={featured.poster}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                    {featured.title}
                  </h3>
                  <p className="mt-2 text-sm line-clamp-2" style={{ color: "var(--featured-sub)" }}>
                    {featured.description}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <span className="flex w-full items-center justify-center gap-2 bg-[#d9f747] py-2.5 text-xs font-semibold text-[#14120c] group-hover:bg-[#e7ff66] transition-colors">
                  View event <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </motion.div>

          {/* 3 Theme-aware Sharp-edged Cards — pop out & fly from RIGHT */}
          {others.map((ev, idx) => (
            <motion.div
              key={ev.id}
              initial={
                idx === 2
                  ? { opacity: 0, x: 64, scale: 0.9, rotate: 2 }
                  : { opacity: 0, y: 42, scale: 0.84 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.68, delay: (idx + 1) * 0.08, type: "spring", stiffness: 200, damping: 24 }}
            >
              <Link
                href={`/gallery#${ev.slug}`}
                className="group flex h-full flex-col justify-between border transition-transform duration-300 hover:-translate-y-1 hover:border-[#d9f747]"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--line-strong)",
                  color: "var(--ink)",
                }}
              >
                <div>
                  <div
                    className="flex items-center justify-between border-b px-5 py-3"
                    style={{ background: "var(--wash)", borderColor: "var(--line)" }}
                  >
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em]" style={{ color: "var(--plum)" }}>
                      {ev.category}
                    </span>
                    <span className="font-mono-tech text-[10px]" style={{ color: "var(--muted)" }}>
                      {ev.participants}
                    </span>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden" style={{ background: "var(--wash)" }}>
                    <img
                      src={ev.poster}
                      alt={ev.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-sm line-clamp-2" style={{ color: "var(--soft)" }}>
                      {ev.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <span
                    className="flex w-full items-center justify-center gap-2 border py-2.5 text-xs font-semibold transition-colors group-hover:bg-[#d9f747] group-hover:text-[#14120c] group-hover:border-[#bfdc2a]"
                    style={{ borderColor: "var(--line-strong)", background: "var(--paper)", color: "var(--ink)" }}
                  >
                    Explore photos <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Team Strip with Palomino clip-path reveals */}
        <div className="mt-24 pt-16 border-t" style={{ borderColor: "var(--line)" }}>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>
                03 · Leadership
              </span>
              <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
                Meet the{" "}
                <span className="prix-em" style={{ color: "var(--green-stroke)" }}>
                  team.
                </span>
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex w-fit items-center gap-2 rounded-[9px] border px-5 py-2.5 text-sm font-semibold transition-colors"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              Full roster &amp; contacts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 overflow-x-clip">
            {TEAM.map((m, i) => (
              <motion.div
                key={m.id}
                initial={
                  i === 0
                    ? { opacity: 0, x: -58, rotate: -3, scale: 0.88 }
                    : i === 4
                      ? { opacity: 0, x: 58, rotate: 3, scale: 0.88 }
                      : { opacity: 0, y: 48, scale: 0.8 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.66, delay: i * 0.07, type: "spring", stiffness: 210, damping: 24 }}
                className="group flex h-full flex-col overflow-hidden border transition-transform duration-300 hover:-translate-y-1.5 hover:border-[#d9f747]"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
              >
                <div className="relative aspect-[3/4] overflow-hidden" style={{ background: m.isCutout ? "#f8f7fa" : "var(--wash)" }}>
                  <img
                    src={m.image}
                    alt={m.name}
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                      m.isCutout ? "object-contain object-bottom pt-4" : "object-cover"
                    }`}
                    style={!m.isCutout ? { objectPosition: m.objectPosition || "50% 18%" } : undefined}
                  />
                </div>
                <div className="border-t p-4" style={{ borderColor: "var(--line)" }}>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--plum)" }}>
                    {m.role}
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold" style={{ color: "var(--ink)" }}>
                    {m.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
