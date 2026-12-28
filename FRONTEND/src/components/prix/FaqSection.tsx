"use client";

import { useId, useState } from "react";
import { Plus, Search } from "lucide-react";

const FAQS = [
  { cat: "Membership", q: "Who can join LINPACK Club?", a: "Any student from any branch or batch at VIT Bhopal University is welcome — no prior MATLAB or LaTeX experience is required." },
  { cat: "Membership", q: "How do I officially register?", a: "Click 'Join club' in the top navigation bar to fill out our official Google Form registration, then attend our next orientation or workshop." },
  { cat: "Learning", q: "Do I need a paid MATLAB license?", a: "VIT Bhopal students get campus access to MATLAB & Simulink, and we also link to MathWorks' free interactive MATLAB Onramp in our Resources hub." },
  { cat: "Learning", q: "What is Overleaf & LaTeX used for?", a: "Overleaf is a collaborative cloud editor for LaTeX — the industry standard for formatting research papers, lab reports, theses, and resumes cleanly." },
  { cat: "Events", q: "Do participants receive certificates?", a: "Yes. Every verified attendee of our workshops and hackathons receives an official digital participation certificate via college email." },
  { cat: "Events", q: "How does Hack Matrix screening work?", a: "Teams submit a concise PPT covering problem statement, architecture, and stack online, then shortlisted squads build live prototypes offline on campus." },
  { cat: "Events", q: "Can I compete solo or do I need a team?", a: "Hack Matrix supports Solo, Duo (2 members), and Squad (3–4 members) formats so you can register however you prefer." },
  { cat: "Membership", q: "Are events only technical?", a: "No! Alongside MATLAB workshops and hackathons, we host flagship campus-culture events like VITB Got Latent Season 2 with 400+ attendees." },
];

const CATS = ["All", "Membership", "Events", "Learning"] as const;

/** Animates grid rows 0fr -> 1fr so the answer opens to its natural height without measuring it */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div
      className={`rounded-[14px] border transition-all duration-300 hover:border-[#d9f747]/70 ${
        open ? "shadow-[0_10px_28px_rgba(0,0,0,0.08)]" : ""
      }`}
      style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[14px] p-5 text-left font-display text-[16.5px] font-semibold"
          style={{ color: "var(--ink)" }}
        >
          <span>{q}</span>
          <span
            className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 motion-reduce:transition-none"
            style={{ borderColor: "var(--line-strong)", background: "var(--paper)", color: "var(--ink)" }}
          >
            <Plus className="h-4 w-4" />
          </span>
        </button>
      </h3>
      <div
        id={id}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-[380ms] ease-[var(--ease)] motion-reduce:transition-none ${
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mx-5 border-t pt-3.5 pb-5 text-[14.5px] leading-relaxed" style={{ borderColor: "var(--line)", color: "var(--soft)" }}>
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * 2-column searchable FAQ on #f5effa wash matching Prix's #faq band.
 * Circular '+' buttons flip to electric chartreuse #d9f747 when expanded!
 */
export function FaqSection() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [search, setSearch] = useState("");

  const filtered = FAQS.filter((item) => {
    const matchCat = cat === "All" || item.cat === cat;
    const matchQ =
      !search.trim() ||
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <section
      id="faq"
      className="relative overflow-hidden pt-24 pb-28 sm:pt-28 sm:pb-32 transition-colors duration-300"
      style={{ background: "var(--wash)" }}
    >
      {/* Smooth top wave seamlessly transitioning from --paper to --wash */}
      <div className="absolute inset-x-0 top-0 leading-none overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block h-[24px] sm:h-[38px] w-full">
          <path d="M0,34 C360,4 1080,48 1440,18 L1440,0 L0,0 Z" style={{ fill: "var(--paper)" }} />
        </svg>
      </div>
      {/* Decorative corner PCB traces matching Prix FAQ */}
      <svg aria-hidden="true" viewBox="0 0 260 120" className="pointer-events-none absolute right-0 top-0 h-28 w-64 opacity-40" fill="none">
        <path d="M260 28 H140 L108 60 H0" stroke="#c8bad6" strokeWidth="1.5" />
        <path d="M260 28 H140 L108 60 H0" stroke="#763984" strokeWidth="2" pathLength="1" className="pcb-pulse-slow" />
      </svg>

      <div className="wrap relative z-10">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>FAQ</span>
            <h2 className="prix-h2" style={{ color: "var(--ink)" }}>
              Before you{" "}
              <span className="prix-em" style={{ color: "var(--green-stroke)" }}>join.</span>
            </h2>
          </div>

          <div
            className="flex items-center gap-2 rounded-xl border px-3.5 py-2.5 w-full md:w-72"
            style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
          >
            <Search className="h-4 w-4 shrink-0" style={{ color: "var(--muted)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full min-h-[24px] bg-transparent text-sm focus:outline-none"
              style={{ color: "var(--ink)" }}
            />
          </div>
        </div>

        {/* Category Filter Pills — theme-aware */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {CATS.map((c) => {
            const selected = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`min-h-[36px] rounded-full border px-4 py-1.5 font-mono-tech text-[11px] font-medium transition-colors ${
                  selected ? "bg-[#d9f747] border-[#bfdc2a] text-[#14120c]" : ""
                }`}
                style={
                  !selected
                    ? { borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--soft)" }
                    : undefined
                }
              >
                {c}
              </button>
            );
          })}
          <span className="ml-2 font-mono-tech text-[11px]" style={{ color: "var(--muted)" }}>
            {filtered.length} questions
          </span>
        </div>

        {/* 2-Column Accordion — never stuck at opacity: 0 on filter changes! */}
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
