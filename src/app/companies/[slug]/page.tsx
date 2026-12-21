import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CompanyMark } from "@/components/CompanyMark";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Reveal, Spotlight } from "@/components/motion";
import { ArrowRight, ArrowUpRight, Button, Icon, SectionHeading } from "@/components/ui";
import { companies, companyBySlug, needs, people, servicesFor, site } from "@/content/site";
import { metaDesc, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ToolStack } from "@/components/ToolStack";

export const dynamicParams = false;
export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = companyBySlug((await params).slug)!;
  return pageMeta({ title: `${c.name}: ${c.discipline}`, description: metaDesc(c.oneLiner, c.pitch), path: `/companies/${c.slug}/` });
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = companyBySlug((await params).slug);
  if (!c) notFound();
  const list = servicesFor(c.slug);
  const lead = people.find((p) => p.name === c.lead);
  const others = companies.filter((o) => o.slug !== c.slug);
  const faqs = list.flatMap((s) => s.faqs).slice(0, 5);

  return (
    <>
      <PageHero eyebrow={`${c.discipline} · A Dropwing Groups company`} title={c.name + "."} lead={c.oneLiner} crumbs={[{ href: "/companies/", label: "Companies" }, { href: `/companies/${c.slug}/`, label: c.name }]} glow={c.accent}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href={`/contact/?needs=${needs.filter((n) => n.company === c.slug).map((n) => n.id).join(",")}`}>Start a project <ArrowRight /></Button>
          {c.externalUrl && (
            <Button href={c.externalUrl} external variant="ghost">
              Visit {c.externalUrl.replace("https://", "")} <ArrowUpRight />
            </Button>
          )}
        </div>
      </PageHero>

      <section className="container-x grid gap-12 py-14 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="text-[clamp(1.5rem,1.15rem+1.3vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.03em]">{c.pitch}</p>
          <p className="mt-8 flex items-start gap-3 text-lg text-muted">
            <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45" style={{ background: c.accent }} />
            {c.promise}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="noise relative flex min-h-80 items-center justify-center overflow-hidden rounded-[1.75rem] bg-ink p-10 ring-hairline">
          <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
          <div aria-hidden className="absolute h-72 w-72 rounded-full opacity-40 blur-[90px]" style={{ background: c.accent }} />
          <div aria-hidden className="absolute h-64 w-64 animate-spin-slow rounded-full p-px" style={{ background: `conic-gradient(from 0deg, transparent, ${c.accent}, transparent 40%)` }}><div className="h-full w-full rounded-full bg-ink" /></div>
          <div aria-hidden className="absolute h-80 w-80 rounded-full border border-white/[0.06]" />
          <CompanyMark c={c} size="lg" className="relative" />
        </Reveal>
      </section>

      <section className="bg-paper-2 py-14 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title={<>What {c.short} <span className="serif-accent" style={{ color: c.accent }}>does.</span></>} />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {list.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 0.06} className={list.length % 2 === 1 && i === list.length - 1 ? "md:col-span-2" : undefined}>
                <Link href={`/services/${s.slug}/`} className="group block h-full">
                  <Spotlight className="h-full card-light lift rounded-[1.5rem] p-6 sm:p-8" color={`${c.accent}22`}>
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-center gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: c.accent }}><Icon name={s.slug} /></span><h3 className="text-h3 font-medium tracking-[-0.03em]">{s.name}</h3></div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </div>
                    <p className="mt-3 leading-relaxed text-muted">{s.summary}</p>
                    <ul className="mt-6 hidden space-y-2 text-[0.95rem] sm:block">
                      {s.includes.slice(0, 4).map((x) => (
                        <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: c.accent }} />{x}</li>
                      ))}
                    </ul>
                  </Spotlight>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-14 sm:py-28 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="What you get" title="Outcomes, not hours." />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {c.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-3 rounded-2xl border border-ink/[0.07] bg-white px-5 py-4 font-medium shadow-[0_12px_30px_-22px_rgba(7,7,10,0.3)]">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white" style={{ background: c.accent }}><Icon name="check" className="h-3.5 w-3.5" /></span>
                {o}
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-12 text-muted">Tools we use</p>
          <div className="mt-4"><ToolStack only={c.slug} /></div>
          {lead && (
            <div className="mt-10 flex items-center gap-4 rounded-2xl bg-paper-2 p-5">
              <span className="grid h-14 w-14 place-items-center rounded-full text-lg font-semibold text-white" style={{ background: c.accent }}>
                {lead.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
              </span>
              <span>
                <span className="block font-semibold">{lead.name}</span>
                <span className="text-sm text-muted">{lead.role}, {lead.org}</span>
              </span>
            </div>
          )}
        </div>
        <div>
          <SectionHeading eyebrow="FAQ" title="Common questions." />
          <div className="mt-10">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <p className="eyebrow text-muted">Also in the group</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/companies/${o.slug}/`} className="group lift card-light flex items-center justify-between rounded-2xl px-5 py-5">
              <span className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full" style={{ background: o.accent }} />{o.name}</span>
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={`Work with ${c.short}.`} accent="Backed by the whole group." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${site.url}/companies/${c.slug}/#org`,
          name: c.name,
          description: c.pitch,
          url: c.externalUrl ?? `${site.url}/companies/${c.slug}/`,
          parentOrganization: { "@id": `${site.url}/#organization` },
          makesOffer: list.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}/` } })),
        }}
      />
    </>
  );
}
