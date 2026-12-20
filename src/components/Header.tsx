"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site, waLink, companies } from "@/content/site";
import { Logo } from "./Logo";
import { cn, WhatsAppIcon, ArrowRight } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const light = scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border,backdrop-filter] duration-500",
        light ? "border-b border-ink/5 bg-paper/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo dark={!light} />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const active = pathname?.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[0.92rem] transition-colors",
                  light ? "text-ink/70 hover:text-ink" : "text-white/70 hover:text-white",
                  active && (light ? "text-ink" : "text-white"),
                )}
              >
                {n.label}
                {active && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-violet" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contact/"
            className={cn(
              "hidden rounded-full px-5 py-2.5 text-[0.9rem] font-medium transition-colors sm:inline-flex",
              light ? "bg-ink text-white hover:bg-violet" : "bg-white text-ink hover:bg-violet hover:text-white",
            )}
          >
            Start a project
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={cn("relative grid h-11 w-11 place-items-center rounded-full lg:hidden", light ? "text-ink" : "text-white")}
          >
            <span className={cn("absolute h-[1.5px] w-5 bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[4px]")} />
            <span className={cn("absolute h-[1.5px] w-5 bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[4px]")} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-x flex min-h-full flex-col pb-10 pt-6">
              <ul className="space-y-1">
                {[...nav, { href: "/contact/", label: "Contact" }].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.5 }}>
                    <Link href={n.href} className="flex items-center justify-between border-b border-white/10 py-4 text-3xl font-semibold tracking-tight text-white">
                      {n.label}
                      <ArrowRight className="h-5 w-5 text-white/40" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <p className="eyebrow mt-10 text-white/40">Our companies</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {companies.map((c) => (
                  <Link key={c.slug} href={`/companies/${c.slug}/`} className="rounded-2xl border border-white/10 p-4 text-sm text-white/80">
                    <span className="mb-2 block h-1.5 w-6 rounded-full" style={{ background: c.accent }} />
                    {c.name}
                  </Link>
                ))}
              </div>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-2 rounded-full bg-violet py-4 font-medium text-white">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp {site.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
