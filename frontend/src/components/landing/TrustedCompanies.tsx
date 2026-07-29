
const trustedCompanies = [
  { name: "Nexus", tag: "Enterprise" },
  { name: "Aura", tag: "Scale-up" },
  { name: "Lumina", tag: "Startup" },
  { name: "Forge", tag: "Agency" },
  { name: "Vertex", tag: "Enterprise" },
  { name: "Nova", tag: "Startup" },
  { name: "Pulse", tag: "Scale-up" },
  { name: "Quantum", tag: "Agency" },
];

// Duplicate for seamless infinite scroll
const doubled = [...trustedCompanies, ...trustedCompanies];

export default function TrustedCompanies() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)] py-16">

      {/* Top / bottom borders */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      {/* Left/right fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent" />

      {/* Label */}
      <p className="mb-10 animate-fade-in-up text-center text-[11px] font-semibold uppercase tracking-[0.35em] text-[var(--text-muted)]">
        Trusted by forward-thinking teams
      </p>

      {/* Row 1 — forward */}
      <div className="flex overflow-hidden">
        <div className="flex animate-marquee gap-4 whitespace-nowrap">
          {doubled.map((item, i) => (
            <div
              key={`row1-${i}`}
              className="flex shrink-0 items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-5 py-2.5 backdrop-blur-sm transition hover:border-[var(--wire-strong)] hover:bg-[var(--surface-2)]"
            >
              <span className="text-sm font-semibold text-[var(--text)]">{item.name}</span>
              <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — reverse */}
      <div className="mt-3 flex overflow-hidden">
        <div className="flex animate-marquee-rev gap-4 whitespace-nowrap">
          {doubled.slice().reverse().map((item, i) => (
            <div
              key={`row2-${i}`}
              className="flex shrink-0 items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-5 py-2.5 backdrop-blur-sm transition hover:border-[var(--wire-strong)] hover:bg-[var(--surface-2)]"
            >
              <span className="text-sm font-semibold text-[var(--text)]">{item.name}</span>
              <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
