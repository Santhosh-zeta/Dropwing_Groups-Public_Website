"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site, waLink, companies, servicesFor } from "@/content/site";
import { cn, WhatsAppIcon, ArrowRight, Icon } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out", hidden && !open && "-translate-y-[120%]")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-x pt-3 sm:pt-4">
        <div
          className={cn(
            "flex h-[60px] items-center justify-between rounded-full pl-4 pr-2 transition-all duration-500 sm:pl-5",
            scrolled || open ? "border border-white/10 bg-ink/75 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-2xl" : "border border-transparent",
          )}
        >
          <Link href="/" aria-label="Dropwing Groups, home" className="group flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/emblem-white.webp" alt="" width={34} height={32} className="h-8 w-auto transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
            <span className="font-display text-[0.95rem] font-semibold tracking-[0.16em] text-white">
              DROPWING<span className="hidden text-white/60 min-[380px]:inline"> GROUPS</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center lg:flex" onMouseLeave={() => setMenu(null)}>
            {nav.map((n) => {
              const active = pathname?.startsWith(n.href);
              const mega = n.href === "/services/" || n.href === "/companies/";
              return (
                <div key={n.href} className="relative" onMouseEnter={() => setMenu(mega ? n.href : null)} onFocus={() => setMenu(mega ? n.href : null)}>
                  <Link href={n.href} aria-haspopup={mega || undefined} aria-expanded={mega ? menu === n.href : undefined} className={cn("relative flex items-center gap-1 rounded-full px-4 py-2 text-[0.95rem] transition-colors", active ? "text-white" : "text-white/60 hover:text-white")}>
                    {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
                    <span className="relative">{n.label}</span>
                    {mega && <svg viewBox="0 0 12 12" aria-hidden className={cn("relative h-2.5 w-2.5 transition-transform duration-300", menu === n.href && "rotate-180")}><path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" /></svg>}
                  </Link>
                </div>
              );
            })}
            <AnimatePresence>
              {menu && (
                <motion.div
                  key="mega"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 top-full mx-auto w-[min(1100px,calc(100vw-48px))] origin-top pt-3"
                >
                  <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink/95 p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
                    {menu === "/services/" ? (
                      <div className="grid grid-cols-4 gap-2">
                        {companies.map((c) => (
                          <div key={c.slug} className="rounded-2xl bg-white/[0.03] p-4">
                            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45"><span className="h-1.5 w-1.5 rounded-full" style={{ background: c.accent }} />{c.discipline}</p>
                            <ul className="mt-3 space-y-0.5">
                              {servicesFor(c.slug).map((s) => (
                                <li key={s.slug}>
                                  <Link href={`/services/${s.slug}/`} className="group/m flex items-center gap-2.5 rounded-xl px-2 py-2 text-[0.88rem] text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white">
                                    <Icon name={s.slug} className="h-4 w-4 shrink-0 text-white/35 transition-colors group-hover/m:text-white" />
                                    {s.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-4 gap-2">
                        {companies.map((c) => (
                          <Link key={c.slug} href={`/companies/${c.slug}/`} className="group/m relative overflow-hidden rounded-2xl bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.07]">
                            <span aria-hidden className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-30 blur-2xl transition-opacity group-hover/m:opacity-60" style={{ background: c.accent }} />
                            <span className="relative block font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">{c.discipline}</span>
                            <span className="relative mt-6 block text-lg font-medium tracking-[-0.02em] text-white">{c.name}</span>
                            <span className="relative mt-1.5 block text-sm leading-snug text-white/55">{c.oneLiner}</span>
                            <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm text-white/70 group-hover/m:text-white">Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/m:translate-x-1" /></span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
          <div className="flex items-center gap-1.5">
            <Link href="/contact/" className="group hidden items-center gap-2 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-[0.88rem] font-medium text-ink transition-colors hover:bg-violet-3 sm:inline-flex">
              Start a project
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-[-45deg]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center rounded-full text-white lg:hidden"
            >
              <span className={cn("absolute h-[1.5px] w-5 bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[4px]")} />
              <span className={cn("absolute h-[1.5px] w-5 bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[4px]")} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 -z-10 overflow-y-auto overflow-x-hidden bg-ink lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div aria-hidden className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-violet opacity-40 blur-[120px]" />
            <div className="container-x relative flex min-h-full flex-col pb-10 pt-28">
              <ul>
                {[...nav, { href: "/contact/", label: "Contact" }].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + 0.05 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={n.href} className="flex items-baseline justify-between border-b border-white/10 py-4 text-[2.4rem] font-medium tracking-[-0.04em] text-white">
                      {n.label}
                      <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-2">
                {companies.map((c) => (
                  <Link key={c.slug} href={`/companies/${c.slug}/`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/80">
                    <span className="mb-3 block h-1.5 w-6 rounded-full" style={{ background: c.accent }} />
                    {c.name}
                  </Link>
                ))}
              </div>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-center gap-2 rounded-full bg-violet py-4 font-medium text-white">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp {site.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
