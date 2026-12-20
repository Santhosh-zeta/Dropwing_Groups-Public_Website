import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CompanyMark } from "@/components/CompanyMark";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/motion";
import { ArrowRight } from "@/components/ui";
import { companies, servicesFor } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Companies",
  description: "Dropwing Design Studio, Fenixa Solutions, PerSyniX and Grovia: the four companies of Dropwing Groups covering design, software, AI automation and digital marketing.",
  path: "/companies/",
});

export default function CompaniesPage() {
  return (
    <>
      <PageHero eyebrow="The group" title="Four specialist companies." accent="One way of working." crumbs={[{ href: "/companies/", label: "Companies" }]} lead="Each company has its own leaders and depth in one discipline. They share standards, tools and one point of contact for you." />
      <section className="container-x space-y-4 py-20 sm:py-28">
        {companies.map((c, i) => (
          <Reveal key={c.slug} delay={0.04 * i}>
            <Link href={`/companies/${c.slug}/`} className="group grid overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white transition-shadow duration-500 hover:shadow-[0_30px_80px_-40px_rgba(10,10,11,0.35)] md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-ink p-10">
                <div aria-hidden className="grid-lines absolute inset-0" />
                <div aria-hidden className="absolute h-64 w-64 rounded-full opacity-40 blur-[80px] transition-transform duration-700 group-hover:scale-125" style={{ background: c.accent }} />
                <CompanyMark c={c} size="lg" className="relative" />
              </div>
              <div className="flex flex-col p-8 sm:p-12">
                <p className="eyebrow" style={{ color: c.accent }}>0{i + 1} · {c.discipline}</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{c.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{c.pitch}</p>
                <p className="mt-6 text-sm text-ink/60">{servicesFor(c.slug).map((s) => s.name).join(" · ")}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-medium">
                  Explore {c.short} <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
