const MARKS = [
  "MATLAB",
  "Simulink",
  "Overleaf",
  "LaTeX",
  "Signal Processing",
  "Computer Vision",
  "Robotics",
  "Linear Algebra",
  "VIT Bhopal",
];

/** Subtle #f7f3fb wash compatibility marquee ribbon from Prix */
export function CompatMarquee() {
  const track = [...MARKS, ...MARKS];

  return (
    <section
      className="w-full border-y py-5 overflow-hidden transition-colors duration-300"
      style={{ borderColor: "var(--line)", background: "var(--wash-compat)" }}
    >
      <div className="wrap flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
        <span className="shrink-0 font-mono-tech text-[11.5px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
          Works with
        </span>

        <div
          className="relative flex-1 overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div className="animate-compat-marquee items-center gap-12">
            {track.map((m, i) => (
              <span
                key={`${m}-${i}`}
                className="shrink-0 font-display text-[17px] font-semibold tracking-[-0.02em] opacity-80 hover:opacity-100 transition-opacity"
                style={{ color: "var(--ink)" }}
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
