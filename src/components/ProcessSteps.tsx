"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { process } from "@/content/site";

export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  return (
    <ol ref={ref} className="relative ml-3 sm:ml-6">
      <span aria-hidden className="absolute left-0 top-2 bottom-2 w-px bg-white/10" />
      <motion.span aria-hidden style={{ scaleY }} className="absolute left-0 top-2 bottom-2 w-px origin-top bg-violet-3" />
      {process.map((p, i) => (
        <motion.li
          key={p.n}
          className="relative pb-10 pl-9 last:pb-0 sm:pb-14 sm:pl-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <span aria-hidden className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-violet-3 bg-ink" />
          <span className="font-mono text-sm text-violet-3">{p.n}</span>
          <h3 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-white sm:text-5xl">{p.title}</h3>
          <p className="mt-2 max-w-lg text-lg leading-relaxed text-white/60 sm:mt-3">{p.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
