const rows = [
  {
    label: "Role",
    value: "Junior Node.js Developer",
    meta: "Feat System",
  },
  {
    label: "Based in",
    value: "Mumbai, India",
    meta: "IST · UTC+5:30",
  },
  {
    label: "Focus",
    value: "REST APIs, PostgreSQL, Infra",
    meta: "Backend-first",
  },
  {
    label: "Building",
    value: "DailyCommit & Harness CLI",
    meta: "Side projects",
  },
  {
    label: "Stack",
    value: "Node.js · TypeScript · Prisma · Docker",
    meta: "Nginx / PM2",
  },
];

export default function SnapshotCard() {
  return (
    <aside
      aria-label="Developer profile snapshot"
      className="rounded-2xl border border-line bg-surface card-shadow overflow-hidden"
    >
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-line bg-surface-muted/55">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dim">
          Profile Index
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-live">
          <span className="w-1.5 h-1.5 rounded-full bg-live animate-soft-pulse" />
          Open to work
        </span>
      </div>

      <dl className="divide-y divide-line">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[88px_1fr] gap-4 px-6 py-4 items-baseline"
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
              {row.label}
            </dt>
            <dd className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="text-[14px] font-medium text-ink">{row.value}</span>
              <span className="font-mono text-[11px] text-ink-faint">{row.meta}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-3 divide-x divide-line border-t border-line bg-surface-muted/40">
        <div className="px-4 py-3.5 text-center">
          <div className="font-serif text-[1.6rem] leading-none text-ink">05</div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-faint mt-1">
            Live apps
          </div>
        </div>
        <div className="px-4 py-3.5 text-center">
          <div className="font-serif text-[1.6rem] leading-none text-ink">09</div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-faint mt-1">
            Featured builds
          </div>
        </div>
        <div className="px-4 py-3.5 text-center">
          <div className="font-serif text-[1.6rem] leading-none text-ink">2024</div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-faint mt-1">
            B.E. Grad
          </div>
        </div>
      </div>
    </aside>
  );
}
