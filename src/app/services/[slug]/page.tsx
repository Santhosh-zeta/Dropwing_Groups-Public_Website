import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/motion";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ArrowRight, Button, Icon, SectionHeading, WhatsAppIcon } from "@/components/ui";
import { companyBySlug, needs, serviceBySlug, services, servicesFor, site, waLink } from "@/content/site";
import { metaDesc, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug)!;
  return pageMeta({ title: s.name.length <= 24 ? `${s.name} in Chennai & Worldwide` : `${s.name} in Chennai`, description: metaDesc(s.summary, s.intro), path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const c = companyBySlug(s.company)!;
  const related = servicesFor(c.slug).filter((x) => x.slug !== s.slug).slice(0, 6);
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

      <section className="container-x grid gap-14 py-14 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          {(() => {
            const cut = s.intro.indexOf(". ");
            const lead = cut > 0 ? s.intro.slice(0, cut + 1) : s.intro;
            const rest = cut > 0 ? s.intro.slice(cut + 2) : "";
            return (
              <>
                <p className="text-[clamp(1.5rem,1.15rem+1.3vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.03em]">{lead}</p>
                {rest && <p className="mt-6 max-w-xl text-lead leading-relaxed text-ink/70">{rest}</p>}
              </>
            );
          })()}
          <div className="mt-12">
            <p className="eyebrow text-violet"><span className="h-px w-6 bg-violet" />Ideal for</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.idealFor.map((x) => (
                <li key={x} className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[0.95rem] shadow-[0_8px_20px_-16px_rgba(7,7,10,0.4)]"><Icon name="check" className="h-4 w-4 text-violet" />{x}</li>
              ))}
            </ul>
          </div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-3">
            {[
              { i: "quote", t: "Fixed written quote" },
              { i: "contact", t: "One point of contact" },
              { i: "key", t: "You own everything" },
            ].map((x) => (
              <li key={x.t} className="flex items-center gap-3 rounded-2xl bg-paper-2 px-4 py-3.5 text-sm font-medium">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white text-violet"><Icon name={x.i} className="h-4 w-4" /></span>
                {x.t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="noise relative overflow-hidden rounded-[1.75rem] bg-ink p-8 lg:sticky lg:top-28 lg:self-start text-white ring-hairline sm:p-10">
          <div aria-hidden className="absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-40 blur-[80px]" style={{ background: c.accent }} />
          <div className="relative flex items-center justify-between"><p className="eyebrow text-violet-3">What&apos;s included</p><span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: c.accent }}><Icon name={s.slug} /></span></div>
          <ul className="relative mt-6 space-y-4">
            {s.includes.map((x, i) => (
              <li key={x} className="flex items-baseline gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                <span className="w-6 shrink-0 font-mono text-xs" style={{ color: c.accent }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-white/85">{x}</span>
              </li>
            ))}
          </ul>
          <p className="relative mt-8 text-sm text-white/50">Delivered by {c.name}, part of {site.name}.</p>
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

      <section className="container-x grid gap-12 py-14 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="FAQ" title={<>{s.name}: <span className="serif-accent text-violet">questions.</span></>} />
        <Faq items={s.faqs} />
      </section>

      {related.length > 0 && (
        <section className="container-x pb-20">
          <p className="eyebrow text-muted">Related services</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}/`} className="group lift card-light relative overflow-hidden rounded-2xl p-6">
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: c.accent }} />
                <span className="flex items-start justify-between gap-3 font-semibold"><span className="flex items-start gap-3"><Icon name={r.slug} className="mt-[3px] h-[18px] w-[18px] shrink-0 text-ink/50" />{r.name}</span><ArrowRight className="mt-[3px] shrink-0 transition-transform group-hover:translate-x-1" /></span>
                <span className="mt-2 block text-sm text-muted">{r.summary}</span>
              </Link>
            ))}
          </div>
          <Link href={`/companies/${c.slug}/`} className="link-underline mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium">
            All {servicesFor(c.slug).length} {c.short} services <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}

      <CtaBand title={`Need ${s.name}?`} accent="Let's make a plan." />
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
