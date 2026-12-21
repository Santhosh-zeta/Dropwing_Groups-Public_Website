"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

/** A paragraph whose words light up as you scroll past it. */
export function ScrollStatement({ text, accent }: { text: string; accent: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  const acc = accent.split(" ");
  const total = words.length + acc.length;
  return (
    <p ref={ref} className="max-w-[18ch] text-[2.3rem] font-medium leading-[1.08] tracking-[-0.04em] sm:max-w-[20ch] sm:text-6xl lg:text-[5.2rem]">
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / total, (i + 1) / total]}>
          {w}
        </Word>
      ))}
      {acc.map((w, i) => (
        <Word key={"a" + i} p={scrollYProgress} range={[(words.length + i) / total, (words.length + i + 1) / total]} accent>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, p, range, accent }: { children: string; p: MotionValue<number>; range: [number, number]; accent?: boolean }) {
  const opacity = useTransform(p, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className={"mr-[0.22em] inline-block " + (accent ? "serif-accent text-violet" : "")}>
      {children}
    </motion.span>
  );
}
