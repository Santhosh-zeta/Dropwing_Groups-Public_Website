import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/motion";
import { ArrowUpRight, Icon } from "@/components/ui";
import { companies, servicesFor } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services: Branding, Websites, Apps, AI & Marketing",
  description: "Every service from Dropwing Groups in one place: logo and brand design, website and app development, custom software, cybersecurity, AI chatbots, automation, SEO, GEO, ads and social media.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything your business needs," accent="from one group." crumbs={[{ href: "/services/", label: "Services" }]} lead="Choose one service or combine several. Either way you get one plan, one quote and one point of contact." />
      <section className="container-x py-14 sm:py-28">
        {companies.map((c) => (
          <div key={c.slug} className="grid gap-8 border-t border-ink/10 py-14 first:border-t-0 first:pt-0 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <p className="eyebrow" style={{ color: c.accent }}>{c.discipline}</p>
              <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{c.name}</h2>
              <p className="mt-3 max-w-sm text-muted">{c.oneLiner}</p>
              <Link href={`/companies/${c.slug}/`} className="link-underline mt-5 inline-block text-sm font-medium">About {c.short}</Link>
            </Reveal>
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {servicesFor(c.slug).map((s, i) => (
                <Reveal as="li" key={s.slug} delay={i * 0.04}>
                  <Link href={`/services/${s.slug}/`} className="group flex items-center justify-between gap-4 py-4 sm:items-start sm:gap-6 sm:py-6">
                    <span>
                      <span className="flex items-center gap-4 text-xl font-medium tracking-[-0.03em] transition-colors group-hover:text-violet sm:text-2xl"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-ink/10 bg-white text-ink transition-colors duration-300 group-hover:border-transparent group-hover:bg-[var(--a)] group-hover:text-white" style={{ ["--a" as string]: c.accent }}><Icon name={s.slug} className="h-[18px] w-[18px]" /></span>{s.name}</span>
                      <span className="mt-1.5 hidden pl-14 text-muted sm:block">{s.summary}</span>
                    </span>
                    <span className="relative mt-1 grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-ink/15 transition-all duration-300 group-hover:border-transparent group-hover:text-white" style={{ ["--c" as string]: c.accent }}>
                      <span className="absolute inset-0 scale-0 rounded-full transition-transform duration-300 group-hover:scale-100" style={{ background: c.accent }} />
                      <ArrowUpRight className="relative" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
