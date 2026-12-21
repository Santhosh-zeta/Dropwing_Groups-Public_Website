import { JsonLd } from "./JsonLd";
import { cn } from "./ui";

export function Faq({ items, dark, schema = true }: { items: { q: string; a: string }[]; dark?: boolean; schema?: boolean }) {
  return (
    <div className={cn("faq self-start divide-y border-y", dark ? "divide-white/10 border-white/10" : "divide-ink/10 border-ink/10")}>
      {items.map((f) => (
        <details key={f.q} className="group py-2 [&_summary::-webkit-details-marker]:hidden">
          <summary className={cn("flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-medium tracking-[-0.02em] transition-colors sm:text-xl", dark ? "text-white hover:text-violet-3" : "text-ink hover:text-violet")}>
            {f.q}
            <span aria-hidden className={cn("relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 group-open:rotate-180", dark ? "border-white/20 group-open:bg-white group-open:text-ink" : "border-ink/15 group-open:bg-ink group-open:text-white")}>
              <span className="absolute h-px w-3.5 bg-current" />
              <span className="absolute h-3.5 w-px bg-current transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className={cn("max-w-3xl pb-6 pr-12 leading-relaxed", dark ? "text-muted-dark" : "text-muted")}>{f.a}</p>
        </details>
      ))}
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </div>
  );
}
