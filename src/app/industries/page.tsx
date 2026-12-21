import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal, Spotlight } from "@/components/motion";
import { ArrowRight } from "@/components/ui";
import { companyBySlug, industries, serviceBySlug, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMeta({
  title: "Industries We Serve",
  description: "How Dropwing Groups helps restaurants, retail shops, clinics, schools and events, logistics companies and startups with design, software, AI and marketing.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Made for how" accent="your business works." crumbs={[{ href: "/industries/", label: "Industries" }]} lead="Different businesses need different things. Here is what we usually build for each, and which companies in the group handle it." />
      <section className="container-x grid gap-4 py-14 sm:py-28 md:grid-cols-2">
        {industries.map((ind, i) => (
          <Reveal key={ind.slug} delay={(i % 2) * 0.06}>
            <article id={ind.slug} className="h-full scroll-mt-28">
              <Spotlight className="h-full card-light lift p-8 sm:p-10">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-violet-soft font-mono text-xs text-violet">0{i + 1}</span>
                <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em]">{ind.name}</h2>
                <p className="mt-4 text-muted"><span className="font-medium text-ink">The challenge. </span>{ind.problem}</p>
                <p className="mt-3 text-muted"><span className="font-medium text-ink">What we do. </span>{ind.solution}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {ind.services.map((slug) => {
                    const s = serviceBySlug(slug)!;
                    const c = companyBySlug(s.company)!;
                    return (
                      <li key={slug}>
                        <Link href={`/services/${slug}/`} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 text-sm transition-colors hover:border-ink/40">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.accent }} />
                          {s.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </Spotlight>
            </article>
          </Reveal>
        ))}
      </section>
      <section className="container-x pb-20">
        <Link href="/contact/" className="group noise relative flex flex-col justify-between gap-4 overflow-hidden rounded-[1.75rem] bg-ink p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <span className="text-2xl font-medium tracking-[-0.03em]">Don&apos;t see your industry? We probably still fit.</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-ink transition-colors group-hover:bg-violet-3">Tell us about it <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
        </Link>
      </section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Industries served by ${site.name}`,
          itemListElement: industries.map((ind, i) => ({ "@type": "ListItem", position: i + 1, name: ind.name, url: `${site.url}/industries/#${ind.slug}` })),
        }}
      />
    </>
  );
}
