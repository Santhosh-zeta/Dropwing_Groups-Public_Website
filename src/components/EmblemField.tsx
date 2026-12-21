"use client";
import { useEffect, useRef } from "react";

/**
 * The Dropwing emblem drawn as a living field of light particles.
 * Particles fly in and assemble the emblem, breathe gently, shimmer with a
 * passing light sweep, and part around the cursor or finger.
 * Pauses off-screen; draws a still emblem when reduced motion is on.
 */
type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; s: number; h: number; ph: number };

export function EmblemField({
  className = "",
  density = 1,
  intensity = 1,
  delay = 0,
}: {
  className?: string;
  density?: number;
  intensity?: number;
  delay?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cv.current!;
    const box = wrap.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    let raf = 0;
    let visible = true;
    let pts: P[] = [];
    let norm: { x: number; y: number; h: number }[] = [];
    let W = 0, H = 0, dpr = 1, unit = 1, ar = 0.95;
    const mouse = { x: -9999, y: -9999, on: false };
    const t0 = performance.now() + delay * 1000;

    const img = new Image();
    img.src = "/brand/emblem-white.png";

    function sample() {
      const sw = 150;
      const sh = Math.round((img.height / img.width) * sw);
      const off = document.createElement("canvas");
      off.width = sw; off.height = sh;
      const o = off.getContext("2d")!;
      o.drawImage(img, 0, 0, sw, sh);
      const d = o.getImageData(0, 0, sw, sh).data;
      const step = (small ? 2.6 : 1.85) / Math.sqrt(density);
      const out: { x: number; y: number; h: number }[] = [];
      for (let y = 0; y < sh; y += step) {
        for (let x = 0; x < sw; x += step) {
          const jx = x + (Math.random() - 0.5) * step * 0.6;
          const jy = y + (Math.random() - 0.5) * step * 0.6;
          const i = (Math.floor(jy) * sw + Math.floor(jx)) * 4 + 3;
          if (d[i] > 110) out.push({ x: jx / sw - 0.5, y: jy / sh - 0.5, h: d[i] / 255 });
        }
      }
      norm = out;
      ar = sh / sw;
    }

    function layout() {
      const r = box.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      const size = Math.min(W * 0.92, (H * 0.92) / ar);
      unit = size;
      const cx = W / 2, cy = H / 2;
      const prev = pts;
      pts = norm.map((n, i) => {
        const tx = cx + n.x * size;
        const ty = cy + n.y * size * ar;
        const old = prev[i];
        if (old) return { ...old, tx, ty };
        const a = Math.random() * Math.PI * 2;
        const rr = Math.max(W, H) * (0.6 + Math.random() * 0.6);
        return {
          x: reduce ? tx : cx + Math.cos(a) * rr,
          y: reduce ? ty : cy + Math.sin(a) * rr,
          tx, ty, vx: 0, vy: 0,
          s: (0.55 + Math.random() * 0.9) * (small ? 1.15 : 1),
          h: n.h,
          ph: Math.random() * Math.PI * 2,
        };
      });
    }

    function draw(now: number) {
      const t = Math.max(0, now - t0) / 1000;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "lighter";
      const sweep = ((t * 0.16) % 1.6) - 0.3; // light band moving left to right
      const breathe = 1 + Math.sin(t * 0.9) * 0.012;
      const cx = W / 2, cy = H / 2;
      const R = unit * 0.16;
      for (const p of pts) {
        // target with breathing and a slow float
        const gx = cx + (p.tx - cx) * breathe + Math.sin(t * 0.7 + p.ph) * 0.9;
        const gy = cy + (p.ty - cy) * breathe + Math.cos(t * 0.6 + p.ph) * 0.9;
        const k = t < 0.01 ? 0 : 0.022;
        p.vx += (gx - p.x) * k;
        p.vy += (gy - p.y) * k;
        if (mouse.on) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * 2.4;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;

        const fx = (p.tx - (cx - unit / 2)) / unit; // 0..1 across the emblem
        const band = Math.max(0, 1 - Math.abs(fx - sweep) * 5);
        const tw = 0.55 + 0.45 * Math.sin(t * 2.2 + p.ph * 3);
        const a = Math.min(1, (0.28 + p.h * 0.45) * tw + band * 0.55) * intensity;
        // white at the core, violet towards the edges and the lower half
        const vy = (p.ty - (cy - unit / 2)) / unit;
        const r = Math.round(196 + (255 - 196) * (1 - vy) * 0.6 + band * 40);
        const g = Math.round(181 + (255 - 181) * (1 - vy) * 0.5 + band * 40);
        ctx!.fillStyle = `rgba(${Math.min(255, r)},${Math.min(255, g)},253,${a.toFixed(3)})`;
        const sz = p.s * (1 + band * 0.6);
        ctx!.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      }
      ctx!.globalCompositeOperation = "source-over";
    }

    function loop(now: number) {
      draw(now);
      if (visible) raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
    };
    const onLeave = () => { mouse.on = false; };
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) raf = requestAnimationFrame(loop);
    });
    const onVis = () => {
      const was = visible;
      visible = !document.hidden;
      if (visible && !was && !reduce) raf = requestAnimationFrame(loop);
    };
    let rt = 0;
    const onResize = () => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { layout(); if (reduce) draw(performance.now()); }); };

    img.onload = () => {
      sample();
      layout();
      if (reduce) { draw(performance.now() + 1e6); return; }
      raf = requestAnimationFrame(loop);
      io.observe(box);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVis);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, [density, intensity, delay]);

  return (
    <div ref={wrap} aria-hidden className={"pointer-events-none " + className}>
      <canvas ref={cv} className="block" />
    </div>
  );
}
