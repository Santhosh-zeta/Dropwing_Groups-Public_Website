/**
 * Small drawn previews for each piece of work, so no two cards show the same picture.
 * Pure markup, no client screenshots (those need each client's OK).
 */
const dots = ["#ff5f57", "#febc2e", "#28c840"];

function Chrome({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-t-2xl border border-white/10 bg-ink-3/90 p-4 shadow-2xl ${className}`}>
      <div className="flex gap-1.5">{dots.map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />)}</div>
      {children}
    </div>
  );
}

/** InternalX: a task board. */
function Board({ accent }: { accent: string }) {
  const cols = [3, 2, 2];
  return (
    <Chrome className="h-full">
      <div className="mt-4 grid grid-cols-3 gap-3">
        {cols.map((n, c) => (
          <div key={c} className="space-y-2">
            <span className="block h-1.5 w-1/2 rounded bg-white/20" />
            {Array.from({ length: n }).map((_, k) => (
              <div key={k} className="rounded-lg border border-white/5 bg-white/[0.05] p-2">
                <span className="block h-1.5 w-4/5 rounded bg-white/25" />
                <span className="mt-1.5 block h-1.5 w-1/2 rounded" style={{ background: c === 0 && k === 0 ? accent : "rgba(255,255,255,0.1)" }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Chrome>
  );
}

/** ICMS: a shipment on its route, with status rows. */
function Tracking({ accent }: { accent: string }) {
  const stops = ["Booked", "Picked up", "In transit", "Delivered"];
  return (
    <Chrome className="h-full">
      <div className="mt-5 flex items-center">
        {stops.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <span className="grid h-4 w-4 place-items-center rounded-full border" style={{ borderColor: i < 3 ? accent : "rgba(255,255,255,0.2)", background: i < 3 ? accent : "transparent" }} />
            {i < stops.length - 1 && <span className="h-px flex-1" style={{ background: i < 2 ? accent : "rgba(255,255,255,0.15)" }} />}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-wider text-white/40">
        {stops.map((s) => <span key={s}>{s}</span>)}
      </div>
      <div className="mt-4 space-y-2">
        {[0.7, 0.55, 0.62].map((w, k) => (
          <div key={k} className="flex items-center justify-between rounded-lg bg-white/[0.05] px-3 py-2">
            <span className="block h-1.5 rounded bg-white/25" style={{ width: `${w * 60}%` }} />
            <span className="rounded-full px-2 py-0.5 font-mono text-[9px] text-white/80" style={{ background: k === 0 ? accent : "rgba(255,255,255,0.08)" }}>{k === 0 ? "LIVE" : "OK"}</span>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

/** Kunti Rolls: a phone with a menu and a reorder button. */
function Phone({ accent }: { accent: string }) {
  return (
    <div className="mx-auto h-full w-44 rounded-t-[1.6rem] border border-white/15 bg-ink-3/95 p-3 shadow-2xl">
      <span className="mx-auto block h-1 w-10 rounded-full bg-white/20" />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="rounded-xl bg-white/[0.06] p-2">
            <span className="block aspect-square rounded-lg" style={{ background: k === 0 ? accent : "rgba(255,255,255,0.08)" }} />
            <span className="mt-1.5 block h-1.5 w-3/4 rounded bg-white/25" />
          </div>
        ))}
      </div>
      <span className="mt-3 block rounded-full py-1.5 text-center text-[10px] font-medium text-white" style={{ background: accent }}>Reorder</span>
    </div>
  );
}

/** Event identity: a poster, an ID card and a social post. */
function Print({ accent }: { accent: string }) {
  return (
    <div className="relative mx-auto flex h-full max-w-xs items-end justify-center gap-3">
      <div className="h-[92%] w-28 -rotate-6 rounded-t-xl border border-white/10 bg-ink-3 p-3 shadow-2xl">
        <span className="block h-14 rounded-lg" style={{ background: `linear-gradient(135deg, ${accent}, #6b46e8)` }} />
        <span className="mt-2 block h-2 w-4/5 rounded bg-white/30" />
        <span className="mt-1.5 block h-1.5 w-1/2 rounded bg-white/15" />
      </div>
      <div className="h-[78%] w-20 rounded-t-xl border border-white/10 bg-white/90 p-2 shadow-2xl">
        <span className="mx-auto block h-8 w-8 rounded-full bg-ink/20" />
        <span className="mx-auto mt-2 block h-1.5 w-3/4 rounded bg-ink/40" />
        <span className="mx-auto mt-1 block h-1.5 w-1/2 rounded" style={{ background: accent }} />
      </div>
      <div className="h-[70%] w-24 rotate-6 rounded-t-xl border border-white/10 bg-ink-3 p-2 shadow-2xl">
        <span className="block aspect-square rounded-lg bg-white/10" />
        <span className="mt-2 block h-1.5 w-2/3 rounded bg-white/25" />
      </div>
    </div>
  );
}

export function WorkMock({ title, accent }: { title: string; accent: string }) {
  if (title === "ICMS") return <Tracking accent={accent} />;
  if (title === "Kunti Rolls") return <Phone accent={accent} />;
  if (title.startsWith("Event")) return <Print accent={accent} />;
  return <Board accent={accent} />;
}
