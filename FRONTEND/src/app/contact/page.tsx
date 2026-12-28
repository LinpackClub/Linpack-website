"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE } from "@/data/club";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-12 pb-24 dot-matrix-light transition-colors duration-300" style={{ background: "var(--paper)" }}>
      <div className="wrap">
        <div className="mb-12 border-b pb-10" style={{ borderColor: "var(--line)" }}>
          <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>Get In Touch</span>
          <h1 className="prix-h1" style={{ color: "var(--ink)" }}>
            Let&apos;s build{" "}
            <span className="lime-highlight prix-em">together.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] mb-2" style={{ color: "var(--muted)" }}>Email</p>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-[36px] items-center text-lg sm:text-xl font-medium hover:opacity-80 break-all" style={{ color: "var(--ink)" }}>
                {SITE.email}
              </a>
            </div>
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] mb-2" style={{ color: "var(--muted)" }}>Campus</p>
              <p className="text-lg font-medium" style={{ color: "var(--ink)" }}>{SITE.institution}</p>
              <p className="text-sm" style={{ color: "var(--soft)" }}>{SITE.address}</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] mb-3" style={{ color: "var(--muted)" }}>Channels</p>
              <div className="flex flex-wrap gap-3">
                {SITE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center rounded-full border px-4 py-1.5 text-xs font-medium transition-colors hover:border-[#d9f747]"
                    style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border p-8 md:p-10 shadow-[0_14px_38px_rgba(0,0,0,0.08)]" style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}>
            {submitted ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 text-center">
                <CheckCircle2 className="h-10 w-10" style={{ color: "var(--green-stroke)" }} />
                <h2 className="font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>Message received</h2>
                <p className="max-w-md text-sm" style={{ color: "var(--soft)" }}>
                  Thank you, {name}. You can also reach us directly at{" "}
                  <a href={`mailto:${SITE.email}`} className="underline" style={{ color: "var(--plum)" }}>
                    {SITE.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setEmail("");
                    setMessage("");
                    setSubmitted(false);
                  }}
                  className="mt-2 rounded-[9px] border px-5 py-2 text-xs font-semibold transition-colors hover:border-[#d9f747]"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink)", background: "var(--paper)" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label htmlFor="c-name" className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] mb-2" style={{ color: "var(--muted)" }}>
                    Full Name
                  </label>
                  <input
                    id="c-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-[9px] border px-4 py-3 text-sm focus:border-[#d9f747] focus:outline-none"
                    style={{ borderColor: "var(--line-strong)", background: "var(--paper)", color: "var(--ink)" }}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] mb-2" style={{ color: "var(--muted)" }}>
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@vitbhopal.ac.in"
                    className="w-full rounded-[9px] border px-4 py-3 text-sm focus:border-[#d9f747] focus:outline-none"
                    style={{ borderColor: "var(--line-strong)", background: "var(--paper)", color: "var(--ink)" }}
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] mb-2" style={{ color: "var(--muted)" }}>
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Collaborations, workshops, or club inquiries..."
                    className="w-full resize-none rounded-[9px] border px-4 py-3 text-sm focus:border-[#d9f747] focus:outline-none"
                    style={{ borderColor: "var(--line-strong)", background: "var(--paper)", color: "var(--ink)" }}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-fit items-center gap-2 rounded-[9px] bg-[#d9f747] px-7 py-3 text-sm font-semibold text-[#14120c] transition-colors hover:bg-[#e7ff66]"
                >
                  Send message <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
