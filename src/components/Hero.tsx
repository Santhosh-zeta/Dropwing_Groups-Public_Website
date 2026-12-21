"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { companies, site, waLink } from "@/content/site";
import { RiseText, Magnetic } from "./motion";
import { Button, ArrowRight, WhatsAppIcon, Icon } from "./ui";
import { Aurora } from "./Wings";
import { EmblemField } from "./EmblemField";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const radius = useTransform(scrollYProgress, [0, 1], ["0px", "48px"]);

  return (
    <section ref={ref} className="relative h-[115svh] bg-paper">
      <motion.div style={{ scale, borderBottomLeftRadius: radius, borderBottomRightRadius: radius }} className="noise sticky top-0 flex h-[100svh] origin-top flex-col overflow-hidden bg-ink text-white">
        <Aurora />
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="container-x relative z-10 flex flex-1 flex-col pt-[84px] lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-6 lg:pt-20">
          {/* Emblem made of light */}
          <motion.div style={{ y: artY }} className="relative flex min-h-[120px] flex-1 items-center justify-center lg:order-2 lg:h-[min(72vh,640px)] lg:flex-none">
            <div aria-hidden className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/25 blur-[100px]" />
            <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square h-[92%] max-h-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
            <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square h-[70%] max-h-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]" />
            <EmblemField className="absolute inset-0" delay={0.9} />
            <div className="absolute inset-0 hidden lg:block">
              {companies.map((c, i) => (
                <motion.div
                  key={c.slug}
                  className={"absolute " + ["left-[-2%] top-[16%]", "right-[-4%] top-[10%]", "left-[0%] bottom-[14%]", "right-[-2%] bottom-[8%]"][i]}
                  initial={{ opacity: 0, y: 14, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 2.3 + i * 0.12, duration: 0.9, ease }}
                >
                  <Link href={`/companies/${c.slug}/`} className="glass group flex animate-float items-center gap-3 rounded-full py-2 pl-2 pr-5 text-sm text-white/85 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)] transition-colors hover:border-white/30 hover:text-white" style={{ animationDelay: `${i * -1.8}s` }}>
                    <span className="grid h-8 w-8 place-items-center rounded-full text-white transition-transform duration-500 group-hover:rotate-[-12deg]" style={{ background: c.accent, boxShadow: `0 0 24px ${c.accent}88` }}>
                      <Icon name={["brand-identity", "custom-software-and-saas", "spark", "ai-and-data-solutions"][i]} className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-medium leading-tight">{c.name}</span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">{c.discipline}</span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div style={{ opacity }} className="relative flex flex-col items-center pb-[9vh] pt-4 text-center sm:pb-[8vh] lg:order-1 lg:items-start lg:pb-0 lg:pt-0 lg:text-left">
            <motion.p className="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-white/75" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2, ease }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Taking on new projects · {site.city}, {site.country}
            </motion.p>
            <h1 className="h-display text-[3.1rem] min-[400px]:text-[3.6rem] sm:text-[5rem] lg:text-[4.6rem] xl:text-[5.4rem]">
              <RiseText text="One group." className="block" delay={1.25} />
              <RiseText text="Every capability." className="serif-accent text-gradient block pr-[0.06em] sm:whitespace-nowrap text-[1.06em] leading-[1]" delay={1.4} />
            </h1>
            <motion.p className="mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.7, ease }}>
              Brand design, websites and apps, AI automation and digital marketing. Four specialist companies, one team, one point of contact.
            </motion.p>
            <motion.div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.85, ease }}>
              <Magnetic>
                <Button href="/contact/">
                  Start a project <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Button>
              </Magnetic>
              <Button href={waLink()} external variant="ghost">
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <div className="relative z-10 border-t border-white/10">
          <div className="container-x flex items-center justify-between gap-6 py-4 text-sm text-white/55">
            <div className="flex items-center gap-6 overflow-x-auto [scrollbar-width:none]">
              {companies.map((c) => (
                <Link key={c.slug} href={`/companies/${c.slug}/`} className="flex shrink-0 items-center gap-2 transition-colors hover:text-white">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.accent, boxShadow: `0 0 12px ${c.accent}` }} />
                  {c.name}
                </Link>
              ))}
            </div>
            <span className="hidden shrink-0 items-center gap-2 md:flex">
              Scroll
              <span className="relative h-8 w-[18px] rounded-full border border-white/25">
                <motion.span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-white" animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
              </span>
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
