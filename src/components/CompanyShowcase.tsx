"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { companies, servicesFor, type Company } from "@/content/site";
import { CompanyMark } from "./CompanyMark";
import { ArrowRight, ArrowUpRight, Icon } from "./ui";

/** Desktop: the four companies glide past horizontally while the page scrolls. Phones: stacked panels. */
export function CompanyShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const pad = parseFloat(getComputedStyle(track.current).paddingLeft) || 0;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + pad));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const x = useTransform(scrollYProgress, (v) => -v * dist);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <div ref={ref} className="relative hidden h-[420vh] bg-ink lg:block">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
          <div className="container-x flex items-end justify-between pt-28">
            <div>
              <p className="eyebrow text-violet-3"><span className="h-px w-6 bg-violet-3" />The group</p>
              <h2 className="h-display mt-5 text-6xl text-white xl:text-7xl">
                Four companies. <span className="serif-accent text-violet-3">One team.</span>
              </h2>
            </div>
            <div className="mb-3 w-56">
              <div className="h-px w-full bg-white/15">
                <motion.div style={{ width: bar }} className="h-px bg-white" />
              </div>
              <div className="mt-3 flex justify-between font-mono text-xs text-white/40">
                {companies.map((c, i) => (
                  <span key={c.slug}>0{i + 1}</span>
                ))}
              </div>
            </div>
          </div>
          <motion.div ref={track} style={{ x }} className="mt-10 flex flex-1 gap-6 pb-14 pl-[max(1.25rem,calc((100vw-1240px)/2+2rem))]">
            {companies.map((c, i) => (
              <Panel key={c.slug} c={c} i={i} />
            ))}
          </motion.div>
        </div>
      </div>

      <div className="bg-ink py-16 lg:hidden">
        <div className="container-x mb-8">
          <p className="eyebrow text-violet-3"><span className="h-px w-6 bg-violet-3" />The group</p>
          <h2 className="h-display mt-5 text-[2.6rem] text-white sm:text-6xl">
            Four companies. <span className="serif-accent text-violet-3">One team.</span>
          </h2>
        </div>
        <div className="container-x">
          <div className="rail pb-2">
            {companies.map((c, i) => (
              <div key={c.slug} className="w-[86vw] max-w-[440px]">
                <Panel c={c} i={i} max={4} />
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">Swipe to see all four <ArrowRight className="h-3 w-3" /></p>
        </div>
      </div>
    </>
  );
}

function Panel({ c, i, max = 6 }: { c: Company; i: number; max?: number }) {
  const list = servicesFor(c.slug);
  return (
    <article className="group relative flex h-full w-full shrink-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 p-7 text-white sm:p-10 lg:w-[64vw] lg:max-w-[980px]">
      <div aria-hidden className="absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full opacity-40 blur-[110px] transition-opacity duration-700 group-hover:opacity-60" style={{ background: c.accent }} />
      <div aria-hidden className="grid-lines absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      <span aria-hidden className="pointer-events-none absolute -bottom-10 right-6 select-none text-[11rem] font-medium leading-none tracking-[-0.06em] text-white/[0.04] sm:text-[16rem]">
        0{i + 1}
      </span>
      <div className="relative flex items-start justify-between gap-6">
        <div className="flex h-14 items-center">
          <CompanyMark c={c} size="md" />
        </div>
        <span className="glass rounded-full px-3 py-1.5 text-xs text-white/70">{c.discipline}</span>
      </div>
      <div className="relative mt-10 grid gap-6 sm:gap-8 lg:mt-auto lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <h3 className="h-display text-[2.1rem] sm:text-6xl">{c.name}</h3>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-white/65">{c.oneLiner}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <Link href={`/companies/${c.slug}/`} className="group/b inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-ink">
              Explore {c.short} <ArrowRight className="transition-transform group-hover/b:translate-x-1" />
            </Link>
            {c.externalUrl && (
              <a href={c.externalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm">
                {c.externalUrl.replace("https://", "")} <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
        <ul className="space-y-0 divide-y divide-white/10 border-y border-white/10">
          {list.slice(0, max).map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}/`} className="group/s flex items-center justify-between py-3 text-[0.95rem] text-white/75 transition-colors hover:text-white">
                <span className="flex items-center gap-3"><Icon name={s.slug} className="h-4 w-4 text-white/40 transition-colors group-hover/s:text-white" />{s.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover/s:translate-x-0.5 group-hover/s:opacity-100" />
              </Link>
            </li>
          ))}
          {list.length > max && (
            <li>
              <Link href={`/companies/${c.slug}/`} className="flex items-center justify-between py-3 text-[0.95rem] font-medium text-white transition-colors hover:text-violet-3">
                +{list.length - max} more services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}
