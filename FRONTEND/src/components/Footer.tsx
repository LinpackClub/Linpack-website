"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Send } from "lucide-react";
import { SITE } from "@/data/club";

/** Theme-aware Harbor Footer (Warm cream sunrise in light mode / Dusk twilight in dark mode) */
export function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <div id="contact" className="relative w-full overflow-hidden bg-[#0e0c14]">
      <div className="relative w-full leading-none overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 76" preserveAspectRatio="none" className="block h-[38px] sm:h-[58px] w-full">
          <path d="M0,44 C280,6 560,72 860,32 C1120,-2 1300,58 1440,30 L1440,76 L0,76 Z" style={{ fill: "var(--cream)" }} />
        </svg>
      </div>

      <footer
        className="relative pt-12 sm:pt-16 transition-colors duration-300"
        style={{ background: "var(--cream)", color: "var(--harbor-type)" }}
      >
        <div
          className="wrap grid grid-cols-1 gap-12 border-b pb-14 lg:grid-cols-12"
          style={{ borderColor: "var(--harbor-border)" }}
        >
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="prix-eyebrow" style={{ color: "var(--harbor-accent)" }}>
              Contact the club
            </span>
            <h2 className="prix-h2" style={{ color: "var(--harbor-type)" }}>
              What did{" "}
              <span className="prix-em" style={{ color: "var(--harbor-accent)" }}>
                we miss?
              </span>
            </h2>
            <p className="max-w-md text-[16px] leading-relaxed" style={{ color: "var(--harbor-detail)" }}>
              Have a workshop idea, research collaboration, or sponsorship inquiry? Reach out to the LINPACK team at {SITE.institution}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE.joinFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[9px] px-5 py-3 text-[14.5px] font-semibold transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: "var(--harbor-type)", color: "var(--cream)" }}
              >
                Join LINPACK <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[9px] border px-5 py-3 text-[14.5px] font-semibold transition-colors hover:border-[#d9f747]"
                style={{ borderColor: "var(--harbor-border)", color: "var(--harbor-type)" }}
              >
                Send a message
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end gap-5">
            <div className="flex flex-col gap-1.5 text-[15px]">
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-[36px] w-fit items-center font-medium hover:underline" style={{ color: "var(--harbor-accent)" }}>
                {SITE.email}
              </a>
              <p style={{ color: "var(--harbor-detail)" }}>
                {SITE.institution} · {SITE.address}
              </p>
            </div>

            <form
              onSubmit={onSubscribe}
              className="flex flex-col gap-2 rounded-2xl border p-3"
              style={{ borderColor: "var(--harbor-border)", background: "var(--card)" }}
            >
              <label htmlFor="newsletter-email" className="font-mono-tech text-[11px] uppercase tracking-[0.1em] px-1" style={{ color: "var(--harbor-accent)" }}>
                Event &amp; Workshop Updates
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@vitbhopal.ac.in"
                  className="flex-1 bg-transparent px-2 py-2 text-sm focus:outline-none"
                  style={{ color: "var(--ink)" }}
                />
                <button
                  type="submit"
                  className={`inline-flex h-10 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-all ${
                    joined ? "bg-[#228a56] text-white" : "bg-[#d9f747] text-[#14120c] hover:bg-[#e7ff66]"
                  }`}
                >
                  {joined ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Joined
                    </>
                  ) : (
                    <>
                      Notify me <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="wrap grid grid-cols-2 gap-10 py-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2.5">
              <img src={SITE.logo} alt="LINPACK logo" className="h-7 w-7 object-contain" />
              <span className="font-display text-lg font-semibold tracking-[-0.03em]">
                {SITE.fullName}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed" style={{ color: "var(--harbor-detail)" }}>
              {SITE.subtitle} at {SITE.institution}. Crafted with mathematical precision and creative passion.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-1 text-sm">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] mb-1" style={{ color: "var(--harbor-accent)" }}>Explore</p>
            <Link href="/#about" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85">About</Link>
            <Link href="/#tracks" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85">Tracks</Link>
            <Link href="/#events" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85">Events</Link>
            <Link href="/#ask" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85">Ask LINPACK</Link>
          </div>

          <div className="md:col-span-3 flex flex-col gap-1 text-sm">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] mb-1" style={{ color: "var(--harbor-accent)" }}>Resources</p>
            <Link href="/gallery" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85">Event Gallery</Link>
            <Link href="/team" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85">Leadership Team</Link>
            <Link href="/resources" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85 whitespace-nowrap">MATLAB &amp; Overleaf Hub</Link>
            <Link href="/contact" style={{ color: "var(--harbor-detail)" }} className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85">Contact</Link>
          </div>

          <div className="md:col-span-2 flex flex-col gap-1 text-sm">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] mb-1" style={{ color: "var(--harbor-accent)" }}>Connect</p>
            {SITE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{ color: "var(--harbor-detail)" }}
                className="inline-flex min-h-[32px] items-center hover:opacity-100 opacity-85"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div
          className="wrap relative z-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between font-mono-tech text-[12px] pb-4"
          style={{ color: "var(--harbor-detail)" }}
        >
          <span>{SITE.copyright}</span>
          <span>Est. 2023 · {SITE.campusShort}</span>
        </div>

        {/* Animated Sunrise / Dusk Harbor Horizon */}
        <div
          className="relative mt-2 h-[150px] sm:h-[190px] w-full overflow-hidden transition-all duration-500"
          style={{ background: "var(--horizon-grad)" }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
            <circle cx="1020" cy="112" r="46" fill="#fff7e2" opacity="0.72" />
            <circle cx="1020" cy="112" r="78" fill="#ffe6b8" opacity="0.22" />
            <g className="animate-bird" stroke="#85502b" strokeWidth="1.6" fill="none" opacity="0.55">
              <path d="M320 58 Q326 52 332 58 Q338 52 344 58" />
              <path d="M358 46 Q363 41 368 46 Q373 41 378 46" />
              <path d="M900 42 Q906 36 912 42 Q918 36 924 42" />
            </g>
            <path d="M0 128 Q240 82 500 122 T1020 116 T1440 126 L1440 200 L0 200 Z" fill="#f2c48d" opacity="0.34" />
            <path d="M0 140 Q320 106 640 138 T1260 132 T1440 142 L1440 200 L0 200 Z" fill="#e5ab71" opacity="0.28" />
            <rect x="0" y="146" width="1440" height="54" fill="#d9a06c" opacity="0.2" />
            <path d="M960 156 H1080 M985 166 H1055 M1000 176 H1040" stroke="#fff7e2" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            <g className="animate-sail">
              <path d="M620 146 L664 146 L656 154 L626 154 Z" fill="#232432" opacity="0.82" />
              <path d="M642 146 L642 108 L660 140 Z" fill="#fcf8ed" opacity="0.9" />
              <path d="M639 146 L639 118 L624 142 Z" fill="#fff0cc" opacity="0.8" />
            </g>
          </svg>
        </div>
      </footer>
    </div>
  );
}
