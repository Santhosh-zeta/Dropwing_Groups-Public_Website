import { companies, tools, type CompanySlug } from "@/content/site";
import { Reveal } from "./motion";

/** The tools each company works with, as quiet chips grouped by company. */
export function ToolStack({ only }: { only?: CompanySlug }) {
  const list = only ? companies.filter((c) => c.slug === only) : companies;
  return (
    <div className={only ? "" : "rail md:mx-0 md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:px-0 xl:grid-cols-4"}>
      {list.map((c, i) => (
        <Reveal key={c.slug} delay={i * 0.06} className={only ? "" : "w-[78vw] max-w-[340px] rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 md:w-auto md:max-w-none"}>
          {!only && (
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.accent, boxShadow: `0 0 10px ${c.accent}` }} />
              {c.name}
            </p>
          )}
          <ul className={"flex flex-wrap gap-2 " + (only ? "" : "mt-5")}>
            {tools[c.slug].map((t) => (
              <li key={t} className={only ? "rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-sm" : "rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-white/30 hover:text-white"}>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
