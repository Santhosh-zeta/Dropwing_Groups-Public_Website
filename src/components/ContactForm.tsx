"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { companies, needs, site, waLink } from "@/content/site";
import { ArrowRight, WhatsAppIcon, cn } from "./ui";

const budgets = ["Not sure yet", "Under ₹50,000", "₹50,000 to ₹2 lakh", "₹2 lakh to ₹10 lakh", "Above ₹10 lakh", "International project (USD/EUR)"];

type State = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const params = useSearchParams();
  const [picked, setPicked] = useState<string[]>([]);
  const [state, setState] = useState<State>("idle");
  const [summary, setSummary] = useState("");
  const [all, setAll] = useState(false);

  useEffect(() => {
    const n = params.get("needs");
    if (n) setPicked(n.split(",").filter((id) => needs.some((x) => x.id === id)));
  }, [params]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      company: String(fd.get("company") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      budget: String(fd.get("budget") || ""),
      message: String(fd.get("message") || ""),
      needs: picked.map((id) => needs.find((n) => n.id === id)?.label).filter(Boolean),
      website: String(fd.get("website") || ""), // honeypot
    };
    const text = `Hi Dropwing Groups, I'm ${data.name}${data.company ? ` from ${data.company}` : ""}. I need: ${data.needs.join(", ") || "help with a project"}. Budget: ${data.budget}. ${data.message}`;
    setSummary(text);
    setState("sending");
    try {
      const res = await fetch("/api/contact.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await res.json().catch(() => ({}));
      setState(res.ok && j.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.75rem] bg-ink p-10 text-white">
        <p className="eyebrow text-violet-3">Message received</p>
        <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em]">Thank you. We&apos;ll reply within one working day.</h2>
        <p className="mt-4 text-white/60">If it&apos;s urgent, message us on WhatsApp and mention your name.</p>
        <a href={waLink(summary)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3.5 font-medium">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp {site.whatsappDisplay}
        </a>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-light p-6 sm:p-10" noValidate={false}>
      <fieldset>
        <legend className="flex items-center gap-3 text-sm font-medium"><span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-mono text-[11px] text-white">01</span>What do you need? <span className="text-muted">(pick any)</span></legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {needs.map((n, idx) => {
            const on = picked.includes(n.id);
            const co = companies.find((c) => c.slug === n.company)!;
            return (
              <button
                key={n.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(n.id)}
                className={cn("items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors sm:inline-flex", idx < 10 || all || on ? "inline-flex" : "hidden", on ? "border-ink bg-ink text-white shadow-[0_10px_24px_-12px_rgba(7,7,10,0.6)]" : "border-ink/15 bg-paper hover:border-ink/40 hover:bg-white")}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: co.accent }} />
                {n.label}
              </button>
            );
          })}
          {!all && (
            <button type="button" onClick={() => setAll(true)} className="inline-flex items-center rounded-full border border-dashed border-ink/25 px-3.5 py-2 text-sm text-muted sm:hidden">
              +{needs.length - 10} more
            </button>
          )}
        </div>
      </fieldset>

      <p className="mt-10 flex items-center gap-3 text-sm font-medium"><span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-mono text-[11px] text-white">02</span>About you and the project</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Your name" required autoComplete="name" />
        <Field name="company" label="Business or company" autoComplete="organization" />
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <Field name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" />
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-medium">Budget</span>
          <select name="budget" defaultValue={budgets[0]} className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3.5 outline-none transition-all focus:border-violet focus:bg-white focus:ring-4 focus:ring-violet/10">
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-medium">Tell us about the project</span>
          <textarea name="message" required rows={5} placeholder="What are you trying to achieve, and by when?" className="w-full resize-y rounded-xl border border-ink/15 bg-paper px-4 py-3.5 outline-none transition-all placeholder:text-ink/35 focus:border-violet focus:bg-white focus:ring-4 focus:ring-violet/10" />
        </label>
        {/* Honeypot: hidden from people, bots fill it in */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">We reply within one working day. Happy to sign an NDA first.</p>
        <button type="submit" disabled={state === "sending"} className="btn-shine group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-[#7c55ea] to-violet px-7 py-4 font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_14px_40px_-12px_rgba(91,43,214,0.9)] transition-shadow disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send message"} <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <AnimatePresence>
        {state === "failed" && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-6 overflow-hidden rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm" role="alert">
            <p className="font-medium">The form couldn&apos;t send just now.</p>
            <p className="mt-1 text-muted">Your message is ready to send another way:</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={waLink(summary)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-white">
                <WhatsAppIcon /> Send on WhatsApp
              </a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(summary)}`} className="inline-flex items-center rounded-full border border-ink/20 px-4 py-2.5">
                Send by email
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

function Field({ name, label, type = "text", required, autoComplete }: { name: string; label: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label>
      <span className="mb-2 block text-sm font-medium">
        {label} {required && <span className="text-violet">*</span>}
      </span>
      <input name={name} type={type} required={required} autoComplete={autoComplete} className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3.5 outline-none transition-all focus:border-violet focus:bg-white focus:ring-4 focus:ring-violet/10" />
    </label>
  );
}
