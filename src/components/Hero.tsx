"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { companies, site, waLink } from "@/content/site";
import { RiseText, Magnetic } from "./motion";
import { Button, ArrowRight, WhatsAppIcon } from "./ui";
import { Wings, Aurora } from "./Wings";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const wingsY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const radius = useTransform(scrollYProgress, [0, 1], ["0px", "48px"]);

  return (
    <section ref={ref} className="relative h-[115svh] bg-paper">
      <motion.div style={{ scale, borderBottomLeftRadius: radius, borderBottomRightRadius: radius }} className="noise sticky top-0 flex h-[100svh] origin-top flex-col overflow-hidden bg-ink text-white">
        <Aurora />
        <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]" />

        <motion.div style={{ y: wingsY }} className="pointer-events-none absolute inset-x-0 top-[6%] mx-auto w-[min(1500px,170vw)] -translate-x-[0%] sm:top-[2%]">
          <Wings className="mx-auto w-full opacity-70" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            src="/brand/emblem-white.webp"
            alt=""
            aria-hidden
            className="absolute left-1/2 top-[66%] w-[12%] min-w-16 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_50px_rgba(139,92,246,0.7)]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.95, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.9, ease }}
          />
        </motion.div>

        <motion.div style={{ opacity }} className="container-x relative z-10 mt-auto flex flex-col items-center pb-[13vh] text-center sm:pb-[11vh]">
          <motion.p className="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-white/75" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2, ease }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Taking on new projects · {site.city}, {site.country}
          </motion.p>
          <h1 className="h-display text-[3.2rem] min-[400px]:text-[3.7rem] sm:text-[5.4rem] lg:text-[7.2rem] xl:text-[8.4rem]">
            <RiseText text="One group." className="block" delay={1.25} />
            <RiseText text="Every capability." className="serif-accent text-gradient block pr-[0.06em] text-[1.06em] leading-[1]" delay={1.4} />
          </h1>
          <motion.p className="mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.7, ease }}>
            Brand design, websites and apps, AI automation and digital marketing. Four specialist companies, one team, one point of contact.
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap justify-center gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.85, ease }}>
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
