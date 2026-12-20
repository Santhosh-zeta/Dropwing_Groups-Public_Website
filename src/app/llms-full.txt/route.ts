import { companies, faqs, principles, process, servicesFor, site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const out: string[] = [`# ${site.name}`, "", site.description, "", `Tagline: ${site.tagline}`, `Founded ${site.foundingMonth} in ${site.city}, ${site.country}. MSME (Udyam) ${site.udyam}. Contact ${site.email}, WhatsApp ${site.whatsappDisplay}.`, ""];
  for (const c of companies) {
    out.push(`## ${c.name} (${c.discipline})`, "", c.pitch, "", c.promise, c.externalUrl ? `Website: ${c.externalUrl}` : "", "");
    for (const s of servicesFor(c.slug)) {
      out.push(`### ${s.name}`, "", s.intro, "", "Includes:", ...s.includes.map((x) => `- ${x}`), "", "Ideal for: " + s.idealFor.join("; "), "");
      for (const f of s.faqs) out.push(`Q: ${f.q}`, `A: ${f.a}`, "");
    }
  }
  out.push("## How we work", ...process.map((p) => `${p.n}. ${p.title}: ${p.text}`), "", "## Principles", ...principles.map((p) => `- ${p.title}: ${p.text}`), "", "## FAQ");
  for (const f of faqs) out.push(`Q: ${f.q}`, `A: ${f.a}`, "");
  return new Response(out.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
