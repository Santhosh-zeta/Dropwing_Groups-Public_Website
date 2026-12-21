import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/motion";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ArrowRight, Button, SectionHeading, WhatsAppIcon } from "@/components/ui";
import { companyBySlug, needs, serviceBySlug, services, servicesFor, site, waLink } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug)!;
  return pageMeta({ title: `${s.name} in Chennai & Worldwide`, description: `${s.summary} ${s.intro}`.slice(0, 158), path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const c = companyBySlug(s.company)!;
  const related = servicesFor(c.slug).filter((x) => x.slug !== s.slug);
  const needId = needs.find((n) => n.service === s.slug)?.id ?? "";

  return (
    <>
      <PageHero
        eyebrow={`${c.name} · ${c.discipline}`}
        title={s.name + "."}
        lead={s.summary}
        glow={c.accent}
        crumbs={[{ href: "/services/", label: "Services" }, { href: `/services/${s.slug}/`, label: s.name }]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={`/contact/?needs=${needId}`}>Get a quote <ArrowRight /></Button>
          <Button href={waLink(`Hi Dropwing Groups, I'm interested in ${s.name}.`)} external variant="ghost"><WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp</Button>
        </div>
      </PageHero>

      <section className="container-x grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="text-[1.6rem] font-medium leading-snug tracking-tight sm:text-[2.1rem]">{s.intro}</p>
          <div className="mt-12">
            <p className="eyebrow text-violet"><span className="h-px w-6 bg-violet" />Ideal for</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.idealFor.map((x) => (
                <li key={x} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-[0.95rem]">{x}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[1.75rem] bg-ink p-8 text-white sm:p-10">
          <p className="eyebrow text-violet-3">What&apos;s included</p>
          <ul className="mt-6 space-y-4">
            {s.includes.map((x) => (
              <li key={x} className="flex gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0" aria-hidden><circle cx="10" cy="10" r="9" fill={c.accent} opacity=".2" /><path d="m6 10.5 2.5 2.5L14 7.5" stroke={c.accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span className="text-white/85">{x}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-white/50">Delivered by {c.name}, part of {site.name}.</p>
        </Reveal>
      </section>

      <section className="noise relative overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div aria-hidden className="absolute -right-32 top-10 h-96 w-96 rounded-full opacity-30 blur-[130px]" style={{ background: c.accent }} />
        <div className="container-x relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading dark eyebrow="How it works" title={<>From first message <span className="serif-accent text-violet-3">to launch.</span></>} />
          </div>
          <ProcessSteps />
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="FAQ" title={<>{s.name}: <span className="serif-accent text-violet">questions.</span></>} />
        <Faq items={s.faqs} />
      </section>

      {related.length > 0 && (
        <section className="container-x pb-20">
          <p className="eyebrow text-muted">Related services</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}/`} className="group rounded-2xl border border-ink/[0.07] bg-white shadow-[0_12px_30px_-22px_rgba(7,7,10,0.3)] p-6 transition-colors hover:border-ink/30">
                <span className="flex items-center justify-between font-semibold">{r.name}<ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
                <span className="mt-2 block text-sm text-muted">{r.summary}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBand title={`Let's talk ${s.name.toLowerCase()}.`} accent="One clear plan." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.intro,
          url: `${site.url}/services/${s.slug}/`,
          provider: { "@type": "Organization", name: c.name, parentOrganization: { "@id": `${site.url}/#organization` } },
          areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "Country", name: "India" }, "Worldwide"],
          hasOfferCatalog: { "@type": "OfferCatalog", name: s.name, itemListElement: s.includes.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x } })) },
        }}
      />
    </>
  );
}
