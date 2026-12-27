"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, Terminal } from "lucide-react";
import { answerLinpackQuery, SITE, SUGGESTED_QUERIES } from "@/data/club";
import { AskTerminalMarkdown } from "@/components/prix/AskTerminalMarkdown";

interface HistoryTurn {
  role: "user" | "assistant";
  content: string;
}

/**
 * Dark IDE Workbench band (--night #100f1b with glowing vertical aurora beam)
 * matching Prix's #setup .studio section — housing the interactive ASK LINPACK query system!
 */
export function AskIdeSection() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryTurn[]>([]);
  const [output, setOutput] = useState<{ q: string; a: string } | null>({
    q: "What is LINPACK Club?",
    a: "LINPACK Club is the official MATLAB & Overleaf technical community at VIT Bhopal University (Est. 2023). Ask anything about upcoming events, Hack Matrix, MatlabVerse, workshops, research tracks, leadership, or how to join.",
  });

  const run = async (text?: string) => {
    const clean = (text ?? query).trim();
    if (!clean || loading) return;
    if (text) setQuery(text);
    setLoading(true);

    try {
      const apiBase = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/+$/, "") || "";
      const res = await fetch(`${apiBase}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: clean,
          sessionId,
          history,
        }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        if (data.sessionId) setSessionId(data.sessionId);
        setHistory((prev) => [
          ...prev.slice(-4),
          { role: "user", content: clean },
          { role: "assistant", content: data.reply },
        ]);
        setOutput({ q: clean, a: data.reply });
        return;
      }

      if (res.status === 429 && data.error) {
        setOutput({ q: clean, a: data.error });
        return;
      }

      // Fallback to local knowledge engine if API key is not configured (503) or unavailable
      setOutput({ q: clean, a: answerLinpackQuery(clean) });
    } catch {
      setOutput({ q: clean, a: answerLinpackQuery(clean) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="ask"
      className="relative scroll-mt-16 overflow-hidden bg-[#100f1b] pt-28 pb-28 sm:pt-32 sm:pb-32 text-[#eae4ef]"
    >
      {/* Smooth top wave cutout seamlessly entering from --paper */}
      <div className="absolute inset-x-0 top-0 leading-none overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="block h-[30px] sm:h-[46px] w-full">
          <path d="M0,16 Q720,64 1440,16 L1440,0 L0,0 Z" style={{ fill: "var(--paper)" }} />
        </svg>
      </div>
      {/* Vertical violet-white aurora beam matching Prix .studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(167,139,250,0.55) 0%, rgba(118,57,132,0.28) 45%, transparent 75%)",
        }}
      />

      <div className="wrap relative z-10">
        <div className="mb-12 text-center">
          <span className="prix-eyebrow text-[#d9f747] block mb-3">
            LINPACK Intelligence
          </span>
          <h2 className="prix-h2 text-white">
            Ask{" "}
            <span className="prix-em text-[#d9f747]">LINPACK.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15.5px] text-[#c5b9cf]">
            Explore events, research, workshops, and club membership right inside our interactive query workbench.
          </p>
        </div>

        {/* Realistic IDE Workbench Frame — dramatic pop-out scale reveal */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.88 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.72, type: "spring", stiffness: 180, damping: 24 }}
          className="mx-auto max-w-4xl overflow-hidden rounded-[17px] border border-[#3d3749] bg-[#1b1823] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        >
          {/* Top Chrome Bar */}
          <div className="flex items-center justify-between border-b border-[#3d3749] bg-[#211e2b] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
              <span className="ml-3 font-mono-tech text-[11.5px] text-[#c5b9cf]">
                linpack-query.sh
              </span>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d9f747]/40 bg-[#d9f747]/10 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#d9f747]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d9f747]" /> ONLINE
            </span>
          </div>

          {/* Query Input Area */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[#c5b9cf] mb-2">
              <Terminal className="h-3.5 w-3.5 text-[#d9f747]" />
              <span>student@vit-bhopal:~$ ask-linpack</span>
              <span className="cursor-blink inline-block h-3.5 w-1.5 bg-[#d9f747]" />
            </div>

            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  run();
                }
              }}
              rows={3}
              placeholder="What would you like to know about events, workshops, research, or joining?"
              className="w-full resize-none rounded-lg border border-[#3d3749] bg-[#101017] p-4 font-mono-tech text-sm text-white placeholder:text-[#7c7489] focus:border-[#d9f747] focus:outline-none"
            />

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUERIES.map((sq) => (
                  <button
                    key={sq}
                    type="button"
                    onClick={() => run(sq)}
                    className="rounded-md border border-[#3d3749] bg-[#282434] px-3 py-1.5 font-mono-tech text-[11px] text-[#d8cfe3] transition-colors hover:border-[#d9f747] hover:text-[#d9f747]"
                  >
                    {sq}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => run()}
                disabled={loading || !query.trim()}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#d9f747] px-5 py-2.5 text-xs font-semibold text-[#14120c] transition-all hover:bg-[#e7ff66] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> Processing
                  </>
                ) : (
                  <>
                    Send query <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Terminal Response Pane */}
          <div className="border-t border-[#3d3749] bg-[#101017] p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <img src={SITE.logo} alt="" className="h-4 w-4 object-contain" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#d9f747]">
                {loading ? "Analysing query..." : `Response · "${output?.q}"`}
              </span>
            </div>
            <div className="font-mono-tech text-[13px] leading-relaxed text-[#eae4ef]/90">
              {loading ? (
                <p>Querying LINPACK knowledge base...</p>
              ) : (
                <AskTerminalMarkdown content={output?.a ?? ""} />
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Rounded wave cutout transitioning back onto #fcfaff */}
      <div className="absolute inset-x-0 bottom-0 leading-none overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="block h-[30px] sm:h-[46px] w-full">
          <path d="M0,40 Q720,-8 1440,40 L1440,56 L0,56 Z" style={{ fill: "var(--paper)" }} />
        </svg>
      </div>
    </section>
  );
}
