"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site, waLink } from "@/content/site";
import { WhatsAppIcon, ArrowRight } from "./ui";
import { Magnetic } from "./motion";
import { Aurora } from "./Wings";

export function CtaBand({ title = "Let's build", accent = "something great." }: { title?: string; accent?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], ["64px", "32px"]);
  return (
    <section ref={ref} className="px-3 pb-3 sm:px-4 sm:pb-4">
      <motion.div style={{ scale, borderRadius: radius }} className="noise relative overflow-hidden bg-ink px-6 py-24 text-white sm:px-12 sm:py-36">
        <Aurora />
        <div aria-hidden className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative flex flex-col items-center text-center">
          <p className="eyebrow text-violet-3">Start a project</p>
          <h2 className="h-display mt-6 text-[clamp(3rem,1.6rem+6vw,7.5rem)] leading-[0.95]">
            {title}
            <span className="serif-accent text-gradient block pr-[0.06em] leading-[1.02]">{accent}</span>
          </h2>
          <p className="mt-7 max-w-lg text-lead text-white/65">A short call or a WhatsApp message is all it takes. You get a written plan and a fixed quote, with no obligation.</p>
          <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row">
            <Magnetic strength={0.4}>
              <Link href="/contact/" className="group relative grid h-40 w-40 place-items-center rounded-full bg-white text-ink transition-colors duration-500 hover:bg-violet hover:text-white sm:h-44 sm:w-44">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
                  <defs>
                    <path id="circ" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                  </defs>
                  <text className="fill-current text-[7.5px] uppercase tracking-[0.32em]">
                    <textPath href="#circ">Start a project · Start a project · </textPath>
                  </text>
                </svg>
                <ArrowRight className="h-7 w-7 transition-transform duration-500 group-hover:-rotate-45" />
                <span className="sr-only">Start a project</span>
              </Link>
            </Magnetic>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-white/85 transition-colors hover:border-white/50 hover:text-white">
              <WhatsAppIcon className="h-5 w-5" /> {site.whatsappDisplay}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
