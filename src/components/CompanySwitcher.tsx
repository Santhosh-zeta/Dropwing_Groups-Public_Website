"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { companies, servicesFor } from "@/content/site";
import { CompanyMark } from "./CompanyMark";
import { ArrowRight, ArrowUpRight, cn } from "./ui";

export function CompanySwitcher() {
  const [i, setI] = useState(0);
  const c = companies[i];
  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <div role="tablist" aria-label="Our companies" className="flex flex-col gap-2">
        {companies.map((co, idx) => {
          const active = idx === i;
          return (
            <button
              key={co.slug}
              role="tab"
              aria-selected={active}
              aria-controls="company-panel"
              id={`tab-${co.slug}`}
              onClick={() => setI(idx)}
              onMouseEnter={() => setI(idx)}
              className={cn(
                "group relative flex items-center justify-between overflow-hidden rounded-2xl border px-6 py-6 text-left transition-colors duration-300",
                active ? "border-ink bg-ink text-white" : "border-ink/10 bg-white hover:border-ink/30",
              )}
            >
              <span className="flex items-center gap-5">
                <span className={cn("font-mono text-xs", active ? "text-white/50" : "text-ink/40")}>0{idx + 1}</span>
                <span>
                  <span className="block text-xl font-medium tracking-[-0.03em] sm:text-2xl">{co.name}</span>
                  <span className={cn("mt-1 block text-sm", active ? "text-white/60" : "text-muted")}>{co.discipline}</span>
                </span>
              </span>
              <span className="h-3 w-3 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125" style={{ background: co.accent }} />
            </button>
          );
        })}
      </div>

      <div id="company-panel" role="tabpanel" aria-labelledby={`tab-${c.slug}`} className="relative min-h-[460px] overflow-hidden rounded-[1.75rem] bg-ink p-8 text-white sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full flex-col"
          >
            <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-[90px]" style={{ background: c.accent }} />
            <div className="relative flex min-h-16 items-center">
              <CompanyMark c={c} size="md" />
            </div>
            <p className="relative mt-8 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">{c.oneLiner}</p>
            <p className="relative mt-4 max-w-xl leading-relaxed text-white/65">{c.pitch}</p>
            <ul className="relative mt-8 flex flex-wrap gap-2">
              {servicesFor(c.slug).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="inline-flex rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80 transition-colors hover:border-white/40 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="relative mt-auto flex flex-wrap gap-3 pt-10">
              <Link href={`/companies/${c.slug}/`} className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-ink">
                Explore {c.short} <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              {c.externalUrl && (
                <a href={c.externalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white">
                  Visit {c.externalUrl.replace("https://", "")} <ArrowUpRight />
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
