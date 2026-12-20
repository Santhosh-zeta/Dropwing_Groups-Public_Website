import { companies, faqs, industries, services, site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Founded: ${site.foundingMonth}, ${site.city}, ${site.region}, ${site.country}`,
    `- Registration: MSME (Udyam) ${site.udyam}`,
    `- Contact: ${site.email} · WhatsApp ${site.whatsappDisplay}`,
    `- Serves: businesses in Chennai, across India and internationally`,
    "",
    "## Companies",
    ...companies.map((c) => `- [${c.name}](${site.url}/companies/${c.slug}/): ${c.discipline}. ${c.oneLiner}${c.externalUrl ? ` Website: ${c.externalUrl}` : ""}`),
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}/): ${s.summary}`),
    "",
    "## Industries",
    ...industries.map((i) => `- ${i.name}: ${i.solution}`),
    "",
    "## Key pages",
    `- [About](${site.url}/about/)`,
    `- [Work](${site.url}/work/)`,
    `- [Careers and internships](${site.url}/careers/)`,
    `- [Contact](${site.url}/contact/)`,
    `- [FAQ](${site.url}/faq/)`,
    `- [Full text for AI assistants](${site.url}/llms-full.txt)`,
    "",
    "## Quick answers",
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
