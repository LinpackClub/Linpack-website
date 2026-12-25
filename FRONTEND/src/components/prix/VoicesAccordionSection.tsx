"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CircuitSeparator } from "@/components/PrixMarks";

const VOICES = [
  {
    id: "01",
    name: "Ayush Pandey",
    role: "Computer Science Student · CSE Department",
    tag: "MATLAB Track",
    quote:
      "The MATLAB tutorials were incredibly helpful in getting me up to speed with numerical computing. I can now analyze data more efficiently thanks to the club.",
    image: "/linpack/Ayush.jpeg",
  },
  {
    id: "02",
    name: "Abhinav Singh",
    role: "Engineering Student · Computational Engineering",
    tag: "Live Labs",
    quote:
      "The hands-on approach of the club's MATLAB workshops really helped solidify my understanding. I'm now confident using it for my projects and assignments.",
    image: "/linpack/Abhinav.jpeg",
  },
  {
    id: "03",
    name: "Amit Bankey",
    role: "President · LINPACK Club",
    tag: "Leadership",
    quote:
      "Building Hack Matrix and MatlabVerse showed us what happens when rigorous mathematics meets fearless student execution.",
    image: "/linpack/scroller3.webp",
  },
  {
    id: "04",
    name: "Aastha Patel",
    role: "Vice President · LINPACK Club",
    tag: "Community",
    quote:
      "From Overleaf paper workshops to 400+ students filling the hall for VITB Got Latent Season 2, every event is built for real participation.",
    image: "/linpack/scroller4.webp",
  },
];

const CYCLE_MS = 6000;

/**
 * Editorial Accordion Portrait Strip with auto-cycle timer,
 * live #d9f747 bottom progress strip, and pause-on-hover.
 */
export function VoicesAccordionSection() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);

  const prev = () => setActive((i) => (i - 1 + VOICES.length) % VOICES.length);
  const next = () => setActive((i) => (i + 1) % VOICES.length);

  useEffect(() => {
    if (hovered) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % VOICES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [hovered, active]);

  return (
    <section
      id="testimonials"
      className="pb-20 sm:pb-24 transition-colors duration-300"
      style={{ background: "var(--paper)" }}
    >
      <CircuitSeparator />

      <div className="wrap pt-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="prix-eyebrow block mb-3" style={{ color: "var(--muted)" }}>
              // Field Notes · VIT Bhopal
            </span>
            <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
              What members{" "}
              <span className="prix-em relative inline-block px-2" style={{ color: "var(--green-stroke)" }}>
                notice
                <svg
                  viewBox="0 0 150 62"
                  className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[120%] w-[116%] overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="75"
                    cy="31"
                    rx="70"
                    ry="24"
                    transform="rotate(-3 75 31)"
                    stroke="#228a56"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    pathLength="1"
                    className="pen-stroke-animate"
                  />
                </svg>
              </span>{" "}
              first.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tabular-nums mr-1" style={{ color: "var(--soft)" }}>
              0{active + 1} / 0{VOICES.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous voice"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:bg-[#d9f747] hover:text-[#14120c] hover:border-[#bfdc2a]"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next voice"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:bg-[#d9f747] hover:text-[#14120c] hover:border-[#bfdc2a]"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Accordion Portrait Strip (pauses auto-cycle on hover) */}
        <div
          className="flex flex-col gap-3 md:flex-row md:h-[360px]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {VOICES.map((v, i) => {
            const isOpen = i === active;
            return (
              <div
                key={v.id}
                onClick={() => setActive(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                className={`relative overflow-hidden rounded-[16px] border cursor-pointer transform-gpu [backface-visibility:hidden] ${
                  isOpen
                    ? "md:flex-[1_1_auto] shadow-[0_18px_46px_rgba(0,0,0,0.1)]"
                    : "md:flex-[0_0_112px] h-20 md:h-auto hover:border-[#d9f747]"
                }`}
                style={{
                  transition: "flex-grow 0.5s cubic-bezier(0.22, 1, 0.36, 1), flex-basis 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease",
                  borderColor: isOpen ? "var(--line-strong)" : "var(--line)",
                  background: isOpen ? "var(--card)" : "var(--pale)",
                }}
              >
                {/* Collapsed portrait layer stays full-bleed with centered label (zero side shift or clipping!) */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
                  }`}
                >
                  <img
                    src={v.image}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top grayscale opacity-65 transition-all duration-300 hover:opacity-90 hover:grayscale-0 transform-gpu [backface-visibility:hidden]"
                  />
                  <div className="absolute inset-0 bg-[#140d18]/45" />
                  <div className="absolute inset-0 flex items-center justify-center px-2">
                    <span className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.18em] text-white md:-rotate-90 md:whitespace-nowrap drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
                      {v.name.split(" ")[0]}
                    </span>
                  </div>
                </div>

                {/* Expanded quote + portrait layer */}
                <div
                  className={`grid h-full grid-cols-1 md:grid-cols-12 transition-opacity duration-300 ${
                    isOpen
                      ? "relative opacity-100"
                      : "absolute inset-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="md:col-span-7 flex flex-col justify-between gap-6 p-7 sm:p-9">
                    <div>
                      <span className="inline-block rounded-sm bg-[#d9f747] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold uppercase text-[#261029]">
                        {v.tag}
                      </span>
                      <blockquote className="mt-5 font-editorial text-xl sm:text-2xl leading-[1.35]" style={{ color: "var(--ink)" }}>
                        &ldquo;{v.quote}&rdquo;
                      </blockquote>
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold" style={{ color: "var(--ink)" }}>
                        {v.name}
                      </p>
                      <p className="text-xs font-mono-tech" style={{ color: "var(--muted)" }}>
                        {v.role}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5 relative min-h-[200px] md:min-h-full overflow-hidden transform-gpu [backface-visibility:hidden]" style={{ background: "var(--wash)" }}>
                    <img
                      src={v.image}
                      alt={v.name}
                      decoding="async"
                      className="h-full w-full object-cover object-top transform-gpu [backface-visibility:hidden]"
                    />
                    <div
                      className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-20"
                      style={{ background: "linear-gradient(to right, var(--card), transparent)" }}
                    />
                  </div>

                  {/* Live auto-advance progress bar */}
                  {isOpen && !hovered && (
                    <motion.span
                      key={`voice-prog-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#d9f747]"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
