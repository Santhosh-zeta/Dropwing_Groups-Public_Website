"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { companies, needs } from "@/content/site";
import { ArrowRight, cn } from "./ui";

export function NeedsBuilder() {
  const [picked, setPicked] = useState<string[]>(["website", "seo"]);
  const [all, setAll] = useState(false);
  const router = useRouter();
  const team = useMemo(() => companies.filter((c) => needs.some((n) => picked.includes(n.id) && n.company === c.slug)), [picked]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="card-light p-6 sm:p-8">
        <p className="text-sm font-medium text-muted">Tap everything you need</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {needs.map((n, idx) => {
            const on = picked.includes(n.id);
            const co = companies.find((c) => c.slug === n.company)!;
            return (
              <button
                key={n.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(n.id)}
                className={cn(
                  "items-center gap-2 rounded-full border px-3.5 py-2 text-[0.92rem] transition-all duration-200 sm:inline-flex sm:px-4 sm:py-2.5 sm:text-[0.95rem]",
                  idx < 8 || all || on ? "inline-flex" : "hidden",
                  on ? "border-ink bg-ink text-white" : "border-ink/15 bg-paper text-ink hover:border-ink/40",
                )}
              >
                <span className="h-2 w-2 rounded-full transition-transform" style={{ background: co.accent, transform: on ? "scale(1.3)" : "scale(1)" }} />
                {n.label}
              </button>
            );
          })}
          {!all && (
            <button type="button" onClick={() => setAll(true)} className="inline-flex items-center rounded-full border border-dashed border-ink/25 px-3.5 py-2 text-[0.92rem] text-muted sm:hidden">
              +{needs.length - 8} more
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col rounded-[1.75rem] bg-ink p-6 text-white sm:p-8">
        <p className="text-sm text-white/50">Your Dropwing team</p>
        <div className="mt-5 min-h-[120px] space-y-2 sm:min-h-[180px]">
          <AnimatePresence initial={false}>
            {team.length === 0 && (
              <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-white/50">
                Pick something on the left and we&apos;ll show who handles it.
              </motion.p>
            )}
            {team.map((c) => (
              <motion.div
                key={c.slug}
                layout
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3"
              >
                <span className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.accent }} />
                  {c.name}
                </span>
                <span className="text-xs text-white/40">{c.discipline}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <p className="mt-4 text-sm text-white/50">One point of contact coordinates all of it.</p>
        <button
          type="button"
          disabled={picked.length === 0}
          onClick={() => router.push(`/contact/?needs=${picked.join(",")}`)}
          className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-violet px-6 py-3.5 font-medium transition-colors hover:bg-violet-2 disabled:opacity-40"
        >
          Send this brief <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
