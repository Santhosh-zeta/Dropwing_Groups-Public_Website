"use client";
import { motion } from "framer-motion";

/** Line-art wings drawn from the Dropwing emblem's idea: feathers fanning out from a centre. */
function feathers(n = 16) {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const th = ((196 - 92 * t) * Math.PI) / 180;
    const L = 250 + 190 * Math.sin(Math.PI * (0.15 + 0.7 * t));
    const sx = 470 - 8 * t;
    const sy = 372 - 30 * t;
    const ex = sx + L * Math.cos(th);
    const ey = sy - L * Math.sin(th);
    const c = ((196 - 92 * t - 32) * Math.PI) / 180;
    const cx = sx + L * 0.62 * Math.cos(c);
    const cy = sy - L * 0.62 * Math.sin(c);
    out.push(`M${sx.toFixed(1)} ${sy.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
  }
  return out;
}
const PATHS = feathers();

export function Wings({ className, delay = 0.3, strong = false }: { className?: string; delay?: number; strong?: boolean }) {
  return (
    <svg viewBox="0 0 1000 520" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id="wg" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#c4b5fd" stopOpacity="0" />
          <stop offset="0.35" stopColor="#c4b5fd" stopOpacity={strong ? 0.9 : 0.6} />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity={strong ? 1 : 0.75} />
          <stop offset="0.65" stopColor="#c4b5fd" stopOpacity={strong ? 0.9 : 0.6} />
          <stop offset="1" stopColor="#c4b5fd" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(1000 0) scale(-1 1)" : undefined}>
          <motion.g
            style={{ transformOrigin: "470px 372px" }}
            animate={{ rotate: [0, -2.5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            {PATHS.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                stroke="url(#wg)"
                strokeWidth={1.4 - i * 0.04}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.8, delay: delay + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </motion.g>
        </g>
      ))}
    </svg>
  );
}

export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={"pointer-events-none absolute inset-0 overflow-hidden " + className}>
      <div className="absolute left-[10%] top-[-20%] h-[70vmax] w-[70vmax] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(91,43,214,0.55),transparent_60%)] blur-3xl" />
      <div className="absolute bottom-[-30%] right-[-10%] h-[60vmax] w-[60vmax] animate-aurora-2 rounded-full bg-[radial-gradient(circle,rgba(29,91,255,0.25),transparent_60%)] blur-3xl" />
      <div className="absolute left-[-20%] top-[30%] h-[40vmax] w-[40vmax] animate-aurora-2 rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.18),transparent_60%)] blur-3xl" />
    </div>
  );
}
