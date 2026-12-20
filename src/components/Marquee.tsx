export function Marquee({ items, dark }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={"relative overflow-hidden py-6 " + (dark ? "bg-ink text-white" : "bg-paper text-ink")} aria-hidden>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-2xl font-medium tracking-tight sm:text-3xl">
            {t}
            <span className="h-2 w-2 rotate-45 bg-violet" />
          </span>
        ))}
      </div>
    </div>
  );
}
