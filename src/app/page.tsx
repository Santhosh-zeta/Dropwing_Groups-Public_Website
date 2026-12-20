import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { CompanySwitcher } from "@/components/CompanySwitcher";
import { NeedsBuilder } from "@/components/NeedsBuilder";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { Reveal, Counter, Spotlight } from "@/components/motion";
import { SectionHeading, ArrowRight, ArrowUpRight } from "@/components/ui";
import { audiences, companies, faqs, industries, principles, services, site, work } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />

      <Marquee
        items={["Logos & branding", "Websites", "Mobile apps", "Custom software", "Cybersecurity", "AI chatbots", "Automation", "SEO & GEO", "Google & Meta ads", "Social media"]}
      />

      {/* Intro statement */}
      <section className="container-x py-24 sm:py-32">
        <Reveal>
          <p className="eyebrow text-violet"><span className="h-px w-6 bg-violet" />Why a group</p>
          <p className="mt-8 max-w-5xl text-[1.9rem] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-5xl sm:leading-[1.12]">
            Most businesses juggle a designer, a developer, an ads person and an IT friend.{" "}
            <span className="text-ink/40">
              We put all of them in one group, so your brand, website, automation and marketing are planned together and{" "}
            </span>
            <span className="serif-accent text-violet">actually work together.</span>
          </p>
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-4">
          {[
            { k: <Counter to={4} />, v: "Specialist companies" },
            { k: <><Counter to={30} />+</>, v: "People across the group" },
            { k: <Counter to={services.length} />, v: "Services under one roof" },
            { k: <>{site.founded}</>, v: `Founded in ${site.city}` },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.06} className="bg-paper p-6 sm:p-8">
              <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{s.k}</p>
              <p className="mt-2 text-sm text-muted">{s.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Companies */}
      <section id="companies" className="bg-paper-2 py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="The group" title={<>Four companies. <span className="serif-accent text-violet">One team.</span></>} lead="Each company goes deep in one discipline. Together they cover everything a growing business needs online." />
            <Link href="/companies/" className="group inline-flex shrink-0 items-center gap-2 font-medium">
              All companies <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <Reveal className="mt-14">
            <CompanySwitcher />
          </Reveal>
        </div>
      </section>

      {/* Needs builder */}
      <section className="container-x py-24 sm:py-32">
        <SectionHeading eyebrow="Build your team" title={<>What do you <span className="serif-accent text-violet">need?</span></>} lead="Pick what you're looking for and see which parts of the group will handle it. Send it as a brief in one tap." />
        <Reveal className="mt-14">
          <NeedsBuilder />
        </Reveal>
      </section>

      {/* Audiences */}
      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-2">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <Spotlight className={"h-full rounded-[1.75rem] p-8 sm:p-12 " + (i === 0 ? "bg-white border border-ink/10" : "bg-ink text-white")} color={i === 0 ? "rgba(91,43,214,0.10)" : "rgba(124,85,234,0.25)"}>
                <p className={"eyebrow " + (i === 0 ? "text-violet" : "text-violet-3")}>{a.kicker}</p>
                <h3 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{a.title}</h3>
                <p className={"mt-4 max-w-lg text-lg leading-relaxed " + (i === 0 ? "text-muted" : "text-white/65")}>{a.text}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className={"h-1.5 w-1.5 rotate-45 " + (i === 0 ? "bg-violet" : "bg-violet-3")} />
                      {p}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="container-x pb-24 sm:pb-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Industries" title={<>Who we <span className="serif-accent text-violet">build for.</span></>} />
          <Link href="/industries/" className="group inline-flex shrink-0 items-center gap-2 font-medium">
            All industries <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 3) * 0.05} className="bg-paper">
              <Link href={`/industries/#${ind.slug}`} className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-white sm:p-8">
                <span className="flex items-center justify-between">
                  <span className="text-xl font-semibold tracking-tight">{ind.name}</span>
                  <ArrowUpRight className="text-ink/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet" />
                </span>
                <span className="mt-3 text-[0.95rem] leading-relaxed text-muted">{ind.solution}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="noise relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div aria-hidden className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet opacity-30 blur-[130px]" />
        <div className="container-x relative grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading dark eyebrow="How we work" title={<>Simple, clear, <span className="serif-accent text-violet-3">accountable.</span></>} lead="Five steps from first message to a launched project, with one person who owns it the whole way." />
          </div>
          <ProcessSteps />
        </div>
      </section>

      {/* Principles */}
      <section className="container-x py-24 sm:py-32">
        <SectionHeading eyebrow="Our promises" title={<>The way we <span className="serif-accent text-violet">do business.</span></>} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06} className="group bg-paper p-8 transition-colors duration-500 hover:bg-white sm:p-10">
              <span className="font-mono text-sm text-violet">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Work preview */}
      <section className="bg-paper-2 py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Selected work" title={<>Built by the <span className="serif-accent text-violet">group.</span></>} />
            <Link href="/work/" className="group inline-flex shrink-0 items-center gap-2 font-medium">
              See all work <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {work.slice(0, 2).map((w, i) => {
              const co = companies.find((c) => c.slug === w.company)!;
              return (
                <Reveal key={w.title} delay={i * 0.08}>
                  <Link href="/work/" className="group block h-full overflow-hidden rounded-[1.75rem] bg-ink text-white">
                    <div className="relative h-56 overflow-hidden sm:h-72">
                      <div aria-hidden className="grid-lines absolute inset-0" />
                      <div aria-hidden className="absolute -right-10 -top-10 h-72 w-72 rounded-full opacity-50 blur-[90px] transition-transform duration-700 group-hover:scale-125" style={{ background: co.accent }} />
                      <p className="absolute bottom-6 left-8 text-5xl font-semibold tracking-tight text-white/90 sm:text-6xl">{w.title}</p>
                    </div>
                    <div className="p-8">
                      <p className="text-sm text-white/50">{w.category} · {w.client}</p>
                      <p className="mt-3 leading-relaxed text-white/75">{w.summary}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">Read more <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="Questions" title={<>Good to <span className="serif-accent text-violet">know.</span></>} lead={<>Something else on your mind? <Link href="/contact/" className="text-ink underline underline-offset-4">Ask us directly.</Link></>} />
        <Faq items={faqs.slice(0, 6)} />
      </section>

      <CtaBand />
    </>
  );
}
