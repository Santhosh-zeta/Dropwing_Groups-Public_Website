export function Marquee({ items }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-paper py-8 sm:py-10" aria-hidden>
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-5xl font-medium tracking-[-0.045em] sm:text-7xl">
            <span className={i % 2 ? "serif-accent text-violet" : "text-ink"}>{t}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/emblem-ink.webp" alt="" className="h-9 w-auto opacity-80 sm:h-12" />
          </span>
        ))}
      </div>
    </div>
  );
}
