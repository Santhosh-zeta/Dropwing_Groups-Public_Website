import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/motion";
import { ArrowUpRight, Icon, SectionHeading, principleIcons } from "@/components/ui";
import { companies, people, principles, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Dropwing Groups",
  description: `Dropwing Groups was founded in ${site.city} in ${site.founded} to give businesses one dependable team for design, software, AI and marketing. Registered MSME ${site.udyam}.`,
  path: "/about/",
});

export default function AboutPage() {
  const facts = [
    { k: "Founded", v: site.foundingMonth },
    { k: "Headquarters", v: `${site.city}, ${site.country}` },
    { k: "Companies", v: String(companies.length) },
    { k: "People", v: `${site.teamSize} across the group` },
    { k: "Registration", v: `MSME (Udyam) ${site.udyam}` },
    { k: "Serving", v: "India and international clients" },
  ];
  return (
    <>
      <PageHero eyebrow="About us" title="Built in Chennai." accent="Built to last." crumbs={[{ href: "/about/", label: "About" }]} lead="Dropwing Groups brings design, software, AI and marketing under one roof, so businesses get one dependable team instead of five separate vendors." />

      <section className="container-x grid gap-14 py-14 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-6 text-lg leading-relaxed text-ink/80">
          <p className="text-[1.6rem] font-medium leading-snug tracking-tight text-ink sm:text-[2.1rem]">
            We started Dropwing Groups in {site.foundingMonth} with a simple observation: good businesses lose time and money coordinating people who never talk to each other.
          </p>
          <p>
            A shop owner hires one person for a logo, another for a website, a third for ads, and none of it fits together. A startup founder spends evenings translating between a designer and developers. We built a group where each discipline has its own specialist company, and every project still has one person who owns the result.
          </p>
          <p>
            Today the group is four companies: Dropwing Design Studio for brand and design, Fenixa Solutions for software and technology, PerSyniX for AI and automation, and Grovia for digital marketing. We work with local businesses in Chennai and with clients across India and abroad.
          </p>
          <p>
            We also invest in people. Our internship programme gives students real projects, real mentors and a place to learn how professional work is done.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-ink/10 card-light">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-6 px-7 py-5">
                <dt className="text-sm text-muted">{f.k}</dt>
                <dd className="text-right font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="noise relative overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div aria-hidden className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet opacity-30 blur-[130px]" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="Leadership" title={<>The people <span className="serif-accent text-violet-3">accountable.</span></>} lead="Each company is led by its own CEO. Together they form the group's leadership." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((p, i) => {
              const co = companies.find((c) => c.name === p.org);
              return (
                <Reveal key={p.name} delay={(i % 3) * 0.06}>
                  <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.06]">
                    <span className="relative grid h-16 w-16 place-items-center rounded-full p-[2px]" style={{ background: `conic-gradient(from 200deg, ${co?.accent ?? "#5b2bd6"}, #c4b5fd, ${co?.accent ?? "#5b2bd6"})` }}>
                      <span className="grid h-full w-full place-items-center rounded-full bg-ink text-lg font-semibold tracking-wide">
                        {p.name.split(" ").map((x) => x[0]).slice(0, 2).join("")}
                      </span>
                    </span>
                    <span className="mt-8 text-xl font-medium tracking-[-0.03em]">{p.name}</span>
                    <span className="mt-1 text-white/60">{p.role}, {p.org}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-white/50 group-hover:text-white">LinkedIn <ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-28">
        <SectionHeading eyebrow="What we stand for" title={<>Values we <span className="serif-accent text-violet">work by.</span></>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} className="card-light lift rounded-[1.5rem] p-7">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-soft text-violet"><Icon name={principleIcons[i]} /></span>
              <h3 className="mt-6 text-h3 font-medium tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-muted">
          Want to join us? <Link href="/careers/" className="text-ink underline underline-offset-4">See careers and internships.</Link>
        </p>
      </section>
      <CtaBand />
    </>
  );
}
