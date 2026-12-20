"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { companies, site, waLink } from "@/content/site";
import { RiseText, Magnetic } from "./motion";
import { Button, ArrowRight, WhatsAppIcon } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const ex = useTransform(sx, (v) => v * 24);
  const ey = useTransform(sy, (v) => v * 24);
  const gx = useTransform(sx, (v) => v * -40);
  const gy = useTransform(sy, (v) => v * -40);

  return (
    <section
      className="noise relative isolate min-h-[100svh] overflow-hidden bg-ink text-white"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_65%_45%,black,transparent)]" />
      <motion.div aria-hidden style={{ x: gx, y: gy }} className="absolute right-[-15%] top-[5%] h-[70vmin] w-[70vmin] rounded-full bg-violet opacity-50 blur-[140px]" />
      <motion.div aria-hidden style={{ x: gx, y: gy }} className="absolute bottom-[-20%] left-[-10%] h-[50vmin] w-[50vmin] rounded-full bg-[#1d5bff] opacity-20 blur-[140px]" />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/emblem-white.webp" alt="" aria-hidden className="pointer-events-none absolute -right-[18%] top-28 w-[78vw] max-w-[520px] opacity-[0.07] lg:hidden" />
      <div className="container-x relative grid min-h-[100svh] items-center gap-12 pb-28 pt-32 lg:grid-cols-[1.4fr_0.6fr] lg:pb-24">
        <div className="relative z-10">
          <motion.p
            className="eyebrow mb-8 text-white/60"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Taking on new projects · {site.city}, {site.country}
          </motion.p>
          <h1 className="h-display text-[2.9rem] min-[400px]:text-[3.3rem] sm:text-[4.2rem] lg:text-[4.5rem] xl:text-[5.1rem]">
            <RiseText text="One group." className="block" />
            <RiseText text="Every capability" className="block" delay={0.15} />
            <RiseText text="your business needs." className="serif-accent block text-[1.08em] leading-[1.05] text-violet-3" delay={0.3} />
          </h1>
          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease }}
          >
            Brand design, websites and apps, AI automation and digital marketing from four specialist companies, working as one team with one point of contact.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease }}
          >
            <Magnetic>
              <Button href="/contact/">
                Start a project <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Magnetic>
            <Button href={waLink()} external variant="ghost">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </Button>
          </motion.div>
        </div>

        {/* Emblem with orbiting companies */}
        <motion.div
          className="relative mx-auto hidden aspect-square w-full max-w-[460px] lg:block"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
          aria-hidden
        >
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#b8a4f7" stopOpacity="0.7" />
                <stop offset="1" stopColor="#b8a4f7" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ring)" strokeWidth="0.8" />
            <circle cx="200" cy="200" r="150" fill="none" stroke="white" strokeOpacity="0.08" strokeDasharray="2 6" />
            <circle cx="200" cy="200" r="110" fill="none" stroke="white" strokeOpacity="0.06" />
          </svg>
          <div className="absolute inset-0 animate-spin-slow">
            {companies.map((c, i) => {
              const a = (i / companies.length) * Math.PI * 2 - Math.PI / 4;
              const left = 50 + Math.cos(a) * 47.5;
              const top = 50 + Math.sin(a) * 47.5;
              return (
                <span key={c.slug} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
                  <span className="block h-3.5 w-3.5 rounded-full ring-4 ring-ink" style={{ background: c.accent, boxShadow: `0 0 24px ${c.accent}` }} />
                </span>
              );
            })}
          </div>
          <motion.div style={{ x: ex, y: ey }} className="absolute inset-[22%] grid place-items-center">
            <motion.img
              src="/brand/emblem-white.webp"
              alt=""
              className="h-full w-full object-contain drop-shadow-[0_0_60px_rgba(124,85,234,0.55)]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom strip */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-ink/60 backdrop-blur">
        <div className="container-x flex items-center gap-6 overflow-x-auto py-4 text-sm text-white/60 [scrollbar-width:none]">
          {companies.map((c) => (
            <Link key={c.slug} href={`/companies/${c.slug}/`} className="flex shrink-0 items-center gap-2 transition-colors hover:text-white">
              <span className="h-2 w-2 rounded-full" style={{ background: c.accent }} />
              {c.name}
              <span className="hidden text-white/30 md:inline">· {c.discipline}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
