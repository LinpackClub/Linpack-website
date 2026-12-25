import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE, TEAM } from "@/data/club";

export default function TeamPage() {
  const faculty = TEAM.find((m) => m.isFaculty);
  const core = TEAM.filter((m) => !m.isFaculty);

  return (
    <div className="pt-12 pb-24 dot-matrix-light transition-colors duration-300" style={{ background: "var(--paper)" }}>
      <div className="wrap">
        <div className="mb-12 border-b pb-10" style={{ borderColor: "var(--line)" }}>
          <span className="prix-eyebrow block mb-3" style={{ color: "var(--plum)" }}>
            Leadership & Core Team
          </span>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h1 className="prix-h1" style={{ color: "var(--ink)" }}>
              Meet the{" "}
              <span className="prix-em" style={{ color: "var(--green-stroke)" }}>people.</span>
            </h1>
            <p className="max-w-sm text-[15px] leading-relaxed" style={{ color: "var(--soft)" }}>
              Faculty mentor and student leaders driving technical workshops, hackathons, and research at {SITE.institution}.
            </p>
          </div>
        </div>

        {/* Faculty Coordinator Spotlight */}
        {faculty && (
          <section className="mb-12 grid grid-cols-1 lg:grid-cols-12 border border-[#2b2434] bg-[#141118] text-white overflow-hidden">
            <div className="lg:col-span-4 relative min-h-[340px] bg-[#211e2b]">
              <img
                src={faculty.image}
                alt={faculty.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-8 flex flex-col justify-between gap-6 p-8 md:p-12">
              <div>
                <span className="inline-block rounded-sm bg-[#d9f747] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold uppercase text-[#261029] mb-4">
                  {faculty.index} · {faculty.role}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-4">
                  {faculty.name}
                </h2>
                <p className="text-lg leading-relaxed text-[#d8cfe3] max-w-xl">
                  {faculty.bio}
                </p>
              </div>
              <a
                href={`mailto:${faculty.email}`}
                className="inline-flex min-h-[36px] w-fit items-center gap-2 text-sm text-[#d9f747] hover:underline break-all"
              >
                <Mail className="h-4 w-4 shrink-0" /> {faculty.email}
              </a>
            </div>
          </section>
        )}

        {/* Core Team Grid (1 col on mobile/tablet so emails never truncate; 2 cols on desktop) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {core.map((m) => (
            <article
              key={m.id}
              className="grid grid-cols-1 sm:grid-cols-12 border overflow-hidden transition-colors hover:border-[#d9f747]"
              style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
            >
              <div
                className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[260px]"
                style={{ background: m.isCutout ? "#ffffff" : "var(--wash)" }}
              >
                <img
                  src={m.image}
                  alt={m.name}
                  className={`h-full w-full ${
                    m.isCutout
                      ? "object-contain object-bottom"
                      : "object-cover"
                  }`}
                  style={!m.isCutout ? { objectPosition: m.objectPosition || "50% 18%" } : undefined}
                />
              </div>
              <div className="sm:col-span-7 flex flex-col justify-between gap-5 p-6">
                <div>
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] block mb-1.5" style={{ color: "var(--plum)" }}>
                    {m.index} · {m.role}
                  </span>
                  <h3 className="font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>
                    {m.name}
                  </h3>
                  {m.regNo && (
                    <p className="mt-0.5 font-mono-tech text-[11px] mb-3" style={{ color: "var(--muted)" }}>
                      Reg: {m.regNo}
                    </p>
                  )}
                  <p className="text-[14px] leading-relaxed" style={{ color: "var(--soft)" }}>
                    {m.bio}
                  </p>
                </div>

                <div className="flex flex-col gap-1 border-t pt-3.5 text-[13px]" style={{ borderColor: "var(--line)", color: "var(--soft)" }}>
                  <a href={`mailto:${m.email}`} className="inline-flex min-h-[32px] items-center gap-2 hover:text-[#763984] break-all">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span>{m.email}</span>
                  </a>
                  {m.phone && (
                    <a href={`tel:${m.phone.replace(/\s+/g, "")}`} className="inline-flex min-h-[32px] items-center gap-2 hover:text-[#763984]">
                      <Phone className="h-3.5 w-3.5 shrink-0" />
                      <span>{m.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-t pt-10" style={{ borderColor: "var(--line)" }}>
          <p className="text-xl font-medium" style={{ color: "var(--ink)" }}>
            Interested in joining the next cohort?
          </p>
          <a
            href={SITE.joinFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-[9px] bg-[#d9f747] px-6 py-3 text-sm font-semibold text-[#14120c] hover:bg-[#e7ff66] transition-colors"
          >
            Apply now <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
