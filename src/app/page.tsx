import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { CompanyShowcase } from "@/components/CompanyShowcase";
import { ServiceBento } from "@/components/ServiceBento";
import { ScrollStatement } from "@/components/ScrollStatement";
import { NeedsBuilder } from "@/components/NeedsBuilder";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { ToolStack } from "@/components/ToolStack";
import { Aurora } from "@/components/Wings";
import { Reveal, Counter, Spotlight } from "@/components/motion";
import { SectionHeading, ArrowRight, ArrowUpRight, Icon, principleIcons } from "@/components/ui";
import { audiences, companies, faqs, industries, principles, services, site, work } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Statement + numbers */}
      <section className="container-x pb-24 pt-10 sm:pb-36 sm:pt-16">
        <p className="eyebrow text-violet"><span className="h-px w-6 bg-violet" />Why a group</p>
        <div className="mt-10">
          <ScrollStatement text="Most businesses juggle a designer, a developer, an ads agency and an IT friend. We put them all in one group, so everything is planned together and" accent="actually works together." />
        </div>
        <div className="mt-12 grid grid-cols-2 sm:mt-20 border-t border-ink/10 md:grid-cols-4">
          {[
            { k: <Counter to={4} />, v: "Specialist companies" },
            { k: <><Counter to={30} />+</>, v: "People across the group" },
            { k: <Counter to={services.length} />, v: "Services under one roof" },
            { k: <>{site.founded}</>, v: `Founded in ${site.city}` },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.07} className="border-b border-ink/10 py-8 pr-6 md:border-b-0 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0">
              <p className="text-5xl font-medium tracking-[-0.05em] sm:text-7xl">{s.k}</p>
              <p className="mt-3 text-sm text-muted">{s.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CompanyShowcase />

      {/* Services bento */}
      <section className="container-x py-16 sm:py-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="What we do" title={<>Everything to <span className="serif-accent text-violet">grow online.</span></>} lead="From the first logo sketch to the hundredth customer from Google, handled by people who specialise in each step." />
          <Link href="/services/" className="group inline-flex shrink-0 items-center gap-2 font-medium">
            All {services.length} services <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-14">
          <ServiceBento />
        </div>
      </section>

      <Marquee items={["Logos & branding", "Websites", "Mobile apps", "Custom software", "Cybersecurity", "AI chatbots", "Automation", "SEO & GEO", "Google & Meta ads", "Social media"]} />

      {/* Needs builder */}
      <section className="container-x py-16 sm:py-36">
        <SectionHeading eyebrow="Build your team" title={<>What do you <span className="serif-accent text-violet">need?</span></>} lead="Tap what you're looking for and see which parts of the group will handle it. Send it as a brief in one tap." />
        <Reveal className="mt-14">
          <NeedsBuilder />
        </Reveal>
      </section>

      {/* Audiences */}
      <section className="container-x pb-16 sm:pb-36">
        <div className="grid gap-3 lg:grid-cols-2">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <Spotlight className={"h-full rounded-[2rem] p-8 sm:p-12 " + (i === 0 ? "card-light" : "noise bg-ink text-white ring-hairline")} color={i === 0 ? "rgba(91,43,214,0.08)" : "rgba(139,92,246,0.28)"}>
                <p className={"eyebrow " + (i === 0 ? "text-violet" : "text-violet-3")}>{a.kicker}</p>
                <h3 className="h-display mt-6 text-4xl sm:text-5xl">{a.title}</h3>
                <p className={"mt-5 max-w-lg text-lg leading-relaxed " + (i === 0 ? "text-muted" : "text-white/65")}>{a.text}</p>
                <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                  {a.points.map((p) => (
                    <li key={p} className={"flex items-center gap-3 rounded-2xl px-4 py-3 text-[0.95rem] " + (i === 0 ? "bg-paper" : "bg-white/[0.05]")}>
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

      {/* Process */}
      <section className="noise relative overflow-hidden rounded-[2rem] bg-ink py-24 text-white sm:mx-4 sm:rounded-[3rem] sm:py-36">
        <Aurora className="opacity-60" />
        <div className="container-x relative grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <SectionHeading dark eyebrow="How we work" title={<>Simple. Clear. <span className="serif-accent text-violet-3">Accountable.</span></>} lead="Five steps from first message to a launched project, with one person who owns it the whole way." />
          </div>
          <ProcessSteps />
        </div>
      </section>

      {/* Industries */}
      <section className="container-x py-16 sm:py-36">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Industries" title={<>Who we <span className="serif-accent text-violet">build for.</span></>} />
          <Link href="/industries/" className="group inline-flex shrink-0 items-center gap-2 font-medium">
            All industries <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ul className="mt-14 border-t border-ink/10">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={0.03 * i}>
              <Link href={`/industries/#${ind.slug}`} className="group relative grid items-center gap-3 overflow-hidden border-b border-ink/10 py-7 sm:grid-cols-[80px_1fr_1.2fr_48px] sm:gap-8 sm:py-9">
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                <span className="relative font-mono text-sm text-muted transition-colors group-hover:text-white/50 sm:pl-4">0{i + 1}</span>
                <span className="relative text-3xl font-medium tracking-[-0.04em] transition-colors group-hover:text-white sm:text-4xl">{ind.name}</span>
                <span className="relative text-muted transition-colors group-hover:text-white/70">{ind.solution}</span>
                <span className="relative hidden h-11 w-11 place-items-center rounded-full border border-ink/10 transition-all group-hover:rotate-45 group-hover:border-white/30 group-hover:text-white sm:grid">
                  <ArrowUpRight />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Tools */}
      <section className="noise relative overflow-hidden rounded-[2rem] bg-ink py-24 text-white sm:mx-4 sm:rounded-[3rem] sm:py-32">
        <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="What we build with" title={<>Modern tools, <span className="serif-accent text-violet-3">used well.</span></>} lead="Each company works with the tools that fit its craft, from Figma and Next.js to PyTorch and Google Ads." />
          <div className="mt-14">
            <ToolStack />
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-paper-2 py-16 sm:py-36">
        <div className="container-x">
          <SectionHeading eyebrow="Our promises" title={<>The way we <span className="serif-accent text-violet">do business.</span></>} />
          <div className="rail mt-10 sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.07} className="w-[78vw] max-w-[340px] sm:w-auto sm:max-w-none">
                <Spotlight className="card-light lift group h-full p-8 sm:p-10" color="rgba(91,43,214,0.08)">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-500 group-hover:bg-violet"><Icon name={principleIcons[i]} /></span>
                    <span className="font-mono text-xs text-ink/30">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 text-h3 sm:mt-10 font-medium tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Work preview */}
      <section className="container-x py-16 sm:py-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Selected work" title={<>Built by the <span className="serif-accent text-violet">group.</span></>} />
          <Link href="/work/" className="group inline-flex shrink-0 items-center gap-2 font-medium">
            See all work <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-14 grid gap-3 md:grid-cols-2">
          {work.slice(0, 2).map((w, i) => {
            const co = companies.find((c) => c.slug === w.company)!;
            return (
              <Reveal key={w.title} delay={i * 0.08}>
                <Link href="/work/" className="group block h-full overflow-hidden rounded-[2rem] bg-ink text-white ring-hairline transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden sm:h-80">
                    <div aria-hidden className="grid-lines absolute inset-0" />
                    <div aria-hidden className="absolute -right-10 -top-10 h-80 w-80 rounded-full opacity-50 blur-[90px] transition-transform duration-1000 group-hover:scale-150" style={{ background: co.accent }} />
                    <div className="absolute inset-x-8 bottom-0 h-[62%] translate-y-6 rounded-t-2xl border border-white/10 bg-ink-3/90 p-4 shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-2">
                      <div className="flex gap-1.5">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />)}</div>
                      <div className="mt-4 grid grid-cols-[0.3fr_1fr] gap-3">
                        <div className="space-y-2">{[0, 1, 2, 3].map((k) => <span key={k} className="block h-2 rounded bg-white/10" />)}</div>
                        <div className="grid grid-cols-3 gap-2">{[0, 1, 2, 3, 4, 5].map((k) => <span key={k} className="h-10 rounded-lg" style={{ background: k === 0 ? co.accent : "rgba(255,255,255,0.06)" }} />)}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 sm:p-10">
                    <p className="text-sm text-white/50">{w.category} · {w.client}</p>
                    <p className="mt-3 text-3xl font-medium tracking-[-0.03em]">{w.title}</p>
                    <p className="mt-3 leading-relaxed text-white/65">{w.summary}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x grid gap-12 pb-16 sm:pb-36 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="Questions" title={<>Good to <span className="serif-accent text-violet">know.</span></>} lead={<>Something else on your mind? <Link href="/contact/" className="text-ink underline underline-offset-4">Ask us directly.</Link></>} />
        <Faq items={faqs.slice(0, 6)} />
      </section>

      <CtaBand />
    </>
  );
}
