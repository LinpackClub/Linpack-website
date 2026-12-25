import { ArrowUpRight } from "lucide-react";
import { RESEARCH_DOMAINS, RESOURCES } from "@/data/club";

export default function ResourcesPage() {
  return (
    <div className="pt-12 pb-24 dot-matrix-light transition-colors duration-300" style={{ background: "var(--paper)" }}>
      <div className="wrap">
        <div className="mb-12 border-b pb-10" style={{ borderColor: "var(--line)" }}>
          <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>
            Learning Hub &amp; Research
          </span>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h1 className="prix-h1" style={{ color: "var(--ink)" }}>
              Starter{" "}
              <span className="lime-highlight prix-em">
                resources.
              </span>
            </h1>
            <p className="max-w-sm text-[15px] leading-relaxed" style={{ color: "var(--soft)" }}>
              Curated MATLAB guides, Overleaf LaTeX templates, workshop archives, and applied mathematical research stories.
            </p>
          </div>
        </div>

        <section className="mb-20 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((res, idx) => (
            <a
              key={res.id}
              href={res.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[240px] flex-col justify-between border p-7 transition-all hover:-translate-y-1 hover:border-[#d9f747]"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em]" style={{ color: "var(--plum)" }}>
                    0{idx + 1} · {res.category}
                  </span>
                  <span
                    className={`rounded-sm px-2 py-0.5 font-mono-tech text-[9.5px] uppercase font-semibold ${
                      res.status === "Ready"
                        ? "bg-[#d9f747] text-[#261029]"
                        : "border"
                    }`}
                    style={res.status !== "Ready" ? { borderColor: "var(--line)", background: "var(--wash)", color: "var(--muted)" } : undefined}
                  >
                    {res.status}
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold mb-2 leading-snug" style={{ color: "var(--ink)" }}>
                  {res.title}
                </h2>
                <p className="text-[14px] leading-relaxed" style={{ color: "var(--soft)" }}>
                  {res.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t pt-4 font-mono-tech text-[11px] uppercase" style={{ borderColor: "var(--line)", color: "var(--ink)" }}>
                <span>{res.format}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </section>

        {/* Research Case Studies with high-contrast numbered pill badges */}
        <section id="research" className="scroll-mt-24 border-t pt-16" style={{ borderColor: "var(--line)" }}>
          <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>
            Applied Research Spotlight
          </span>
          <h2 className="prix-h2 mb-10" style={{ color: "var(--ink)" }}>
            Latest research &amp;{" "}
            <span className="prix-em" style={{ color: "var(--green-stroke)" }}>development.</span>
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_DOMAINS.map((r) => (
              <a
                key={r.id}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border overflow-hidden transition-all hover:-translate-y-1 hover:border-[#d9f747]"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
              >
                <div className="relative aspect-[16/10] overflow-hidden" style={{ background: "var(--wash)" }}>
                  <img
                    src={r.image}
                    alt={r.domain}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-sm bg-[#141118]/90 px-2.5 py-1 font-mono-tech text-[10.5px] font-semibold text-[#d9f747] backdrop-blur-sm">
                    {r.id}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2" style={{ color: "var(--ink)" }}>
                      {r.domain}
                    </h3>
                    <p className="text-[14px] leading-relaxed" style={{ color: "var(--soft)" }}>
                      {r.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase" style={{ color: "var(--plum)" }}>
                    Explore research <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
