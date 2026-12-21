"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { companies, type CompanySlug } from "@/content/site";
import { Spotlight } from "./motion";
import { ArrowUpRight, cn } from "./ui";

type Tile = { title: string; text: string; href: string; company: CompanySlug; span: string; visual: ReactNode; dark?: boolean };

const loop = { repeat: Infinity, repeatType: "loop" as const };

function BrandVisual() {
  const sw = ["#07070a", "#5b2bd6", "#c4b5fd", "#f7f6f2", "#E0303F"];
  return (
    <div className="flex h-full items-end justify-between gap-4">
      <div className="flex gap-1.5">
        {sw.map((c, i) => (
          <motion.span key={c} className="h-16 w-7 rounded-full border border-black/10 sm:h-20 sm:w-8" style={{ background: c }} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] }} />
        ))}
      </div>
      <span className="font-serif text-7xl italic leading-none text-ink sm:text-8xl">Aa</span>
    </div>
  );
}

function WebVisual() {
  return (
    <div className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-ink-3">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-3 h-4 flex-1 rounded bg-white/5 px-2 text-[10px] leading-4 text-white/40">yourbusiness.com</span>
      </div>
      <div className="space-y-2.5 p-4">
        <motion.div className="h-3 rounded bg-white/80" initial={{ width: "0%" }} whileInView={{ width: "70%" }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
        <motion.div className="h-3 rounded bg-white/30" initial={{ width: "0%" }} whileInView={{ width: "50%" }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.15 }} />
        <div className="flex gap-2 pt-2">
          <span className="h-6 w-20 rounded-full bg-violet" />
          <span className="h-6 w-16 rounded-full border border-white/20" />
        </div>
      </div>
      <div className="absolute bottom-3 right-3 grid h-16 w-16 place-items-center">
        <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="3" />
          <motion.circle cx="18" cy="18" r="15.5" fill="none" stroke="#28c840" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.98 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3 }} />
        </svg>
        <span className="text-sm font-semibold text-[#28c840]">98</span>
      </div>
    </div>
  );
}

function AppVisual() {
  return (
    <div className="relative mx-auto h-full w-[150px] rounded-[1.6rem] border-[5px] border-ink bg-ink shadow-xl">
      <div className="absolute left-1/2 top-1.5 h-3 w-12 -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full overflow-hidden rounded-[1.2rem] bg-gradient-to-b from-violet to-[#1d5bff] p-3 pt-7">
        <motion.div className="rounded-xl bg-white/95 p-2 text-[10px] text-ink shadow" animate={{ y: [-40, 0, 0, -40], opacity: [0, 1, 1, 0] }} transition={{ duration: 4, times: [0, 0.15, 0.85, 1], ...loop }}>
          <b>Order confirmed</b>
          <br />
          Arriving in 25 min
        </motion.div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-10 rounded-lg bg-white/20" />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatVisual() {
  const msgs = [
    { me: false, t: "Do you deliver to Anna Nagar?" },
    { me: true, t: "Yes! Free delivery above ₹299. Want me to place an order?" },
  ];
  return (
    <div className="flex h-full flex-col justify-end gap-2">
      {msgs.map((m, i) => (
        <motion.div
          key={i}
          className={cn("max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug", m.me ? "self-end rounded-br-md bg-violet text-white" : "self-start rounded-bl-md bg-white text-ink")}
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.7, duration: 0.5 }}
        >
          {m.t}
        </motion.div>
      ))}
      <div className="flex items-center gap-1 self-end px-2">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-white/50" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, delay: i * 0.2, ...loop }} />
        ))}
      </div>
    </div>
  );
}

function FlowVisual() {
  const nodes = ["New lead", "CRM", "WhatsApp", "Invoice"];
  return (
    <div className="flex h-full items-center justify-between gap-1">
      {nodes.map((n, i) => (
        <div key={n} className="flex flex-1 items-center">
          <span className="whitespace-nowrap rounded-lg border border-ink/10 bg-white px-2 py-1.5 text-[11px] font-medium shadow-sm sm:text-[11px]">{n}</span>
          {i < nodes.length - 1 && (
            <span className="relative mx-1 h-px flex-1 overflow-hidden bg-ink/15">
              <motion.span className="absolute inset-y-0 w-4 bg-violet" animate={{ x: ["-100%", "400%"] }} transition={{ duration: 1.4, delay: i * 0.3, ...loop, ease: "linear" }} />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function SeoVisual() {
  return (
    <div className="relative h-full">
      <svg viewBox="0 0 200 80" className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="seo" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#16A34A" stopOpacity="0.35" />
            <stop offset="1" stopColor="#16A34A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d="M0 70 C30 66 45 60 70 52 S110 40 130 30 S170 14 200 6" fill="none" stroke="#16A34A" strokeWidth="2.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }} />
        <path d="M0 70 C30 66 45 60 70 52 S110 40 130 30 S170 14 200 6 V80 H0Z" fill="url(#seo)" />
      </svg>
      <motion.span className="absolute right-0 top-0 rounded-full bg-ink px-3 py-1.5 text-[11px] text-white" initial={{ opacity: 0, y: -6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.2 }}>
        Cited in AI answers ✦
      </motion.span>
    </div>
  );
}

const tiles: Tile[] = [
  { title: "Brand identity", text: "Logos, colours and type that make you instantly recognisable.", href: "/services/brand-identity/", company: "design-studio", span: "lg:col-span-5", visual: <BrandVisual /> },
  { title: "Websites that convert", text: "Fast, mobile-first and built to rank on Google.", href: "/services/website-development/", company: "fenixa-solutions", span: "lg:col-span-7", visual: <WebVisual />, dark: true },
  { title: "Mobile apps", text: "Ordering, bookings and operations on iOS and Android.", href: "/services/mobile-app-development/", company: "fenixa-solutions", span: "lg:col-span-4", visual: <AppVisual /> },
  { title: "AI chatbots", text: "Answer customers on WhatsApp and the web, day and night.", href: "/services/ai-chatbots-and-assistants/", company: "persynix", span: "lg:col-span-4", visual: <ChatVisual />, dark: true },
  { title: "SEO & GEO", text: "Rank on Google and get recommended by AI assistants.", href: "/services/seo-and-geo/", company: "grovia", span: "lg:col-span-4", visual: <SeoVisual /> },
  { title: "Automation", text: "Leads, invoices and follow-ups that run themselves.", href: "/services/workflow-automation/", company: "persynix", span: "lg:col-span-12", visual: <FlowVisual /> },
];

export function ServiceBento() {
  return (
    <div className="rail lg:mx-0 lg:grid lg:grid-cols-12 lg:gap-3 lg:overflow-visible lg:px-0">
      {tiles.map((t, i) => {
        const co = companies.find((c) => c.slug === t.company)!;
        return (
          <motion.div
            key={t.title}
            className={cn("w-[80vw] max-w-[380px] lg:w-auto lg:max-w-none", t.span)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href={t.href} className="group block h-full">
              <Spotlight
                className={cn("flex h-full flex-col rounded-[1.75rem] p-6 transition-transform duration-500 group-hover:-translate-y-1 sm:p-8", t.dark ? "bg-ink text-white ring-hairline" : "card-light")}
                color={t.dark ? "rgba(139,92,246,0.25)" : "rgba(91,43,214,0.08)"}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={cn("inline-flex items-center gap-2 text-xs", t.dark ? "text-white/50" : "text-muted")}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: co.accent }} />
                    {co.name}
                  </span>
                  <span className={cn("grid h-9 w-9 place-items-center rounded-full border transition-all duration-300 group-hover:rotate-45", t.dark ? "border-white/15 group-hover:bg-white group-hover:text-ink" : "border-ink/10 group-hover:bg-ink group-hover:text-white")}>
                    <ArrowUpRight />
                  </span>
                </div>
                <div className={cn("my-6 h-36 sm:my-8 sm:h-44", t.span.includes("12") && "lg:h-16")}>{t.visual}</div>
                <h3 className="mt-auto text-h3 font-medium tracking-[-0.03em] sm:text-[1.7rem]">{t.title}</h3>
                <p className={cn("mt-2 max-w-sm", t.dark ? "text-white/60" : "text-muted")}>{t.text}</p>
              </Spotlight>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
