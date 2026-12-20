import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/motion";
import { Button, SectionHeading, WhatsAppIcon, ArrowRight } from "@/components/ui";
import { site, waLink } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Careers & Internships",
  description: "Join Dropwing Groups in Chennai or remotely. Learning-first internships in software development and design with real projects, mentors and a completion certificate.",
  path: "/careers/",
});

const tracks = [
  { title: "Software development", company: "Fenixa Solutions", text: "Web and app development, backend, cloud and DevOps on real codebases with code review from mentors." },
  { title: "Design", company: "Dropwing Design Studio", text: "Logos, social media creatives, posters, ID cards and UI design for live brands and events." },
  { title: "AI & automation", company: "PerSyniX", text: "Automations, chatbots and AI features using modern tools, with a focus on things that actually ship." },
  { title: "Digital marketing", company: "Grovia", text: "Content, social media, SEO and ads for real businesses, measured with real numbers." },
];

const steps = [
  { t: "Apply", d: "Send your name, skills and portfolio or GitHub on WhatsApp or email." },
  { t: "Short conversation", d: "A friendly chat about your interests and the tools you know." },
  { t: "Onboarding", d: "You sign our standard NDA and join the team as a Special Team member." },
  { t: "Real work", d: "You work on live projects with a mentor for 30 to 45 days, fully online." },
];

const faqs = [
  { q: "Is the internship online?", a: "Yes. Internships run online for 30 to 45 days, so you can join from anywhere." },
  { q: "Is it paid?", a: "The programme is learning-first and free to join; we never charge candidates. Interns who move onto live client projects can earn a stipend, decided by management." },
  { q: "What do I get at the end?", a: "A completion certificate, real work for your portfolio, and a letter of recommendation for interns who do outstanding work." },
  { q: "Do you hire full-time?", a: "We grow the team from people who have worked with us. Strong interns are the first people we talk to when roles open." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Learn by doing" accent="real work." crumbs={[{ href: "/careers/", label: "Careers" }]} lead="Dropwing Groups is a place to learn how professional work is done: real clients, real deadlines and mentors who review your work.">
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={waLink("Hi Dropwing Groups, I'd like to apply for an internship.")} external><WhatsAppIcon className="h-5 w-5" /> Apply on WhatsApp</Button>
          <Button href={`mailto:${site.email}?subject=${encodeURIComponent("Internship application")}`} external variant="ghost">Apply by email <ArrowRight /></Button>
        </div>
      </PageHero>

      <section className="container-x py-20 sm:py-28">
        <SectionHeading eyebrow="Tracks" title={<>Pick your <span className="serif-accent text-violet">track.</span></>} />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {tracks.map((t, i) => (
            <Reveal key={t.title} delay={(i % 2) * 0.06} className="rounded-[1.5rem] border border-ink/10 bg-white p-8">
              <p className="text-sm text-violet">{t.company}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{t.title}</h3>
              <p className="mt-3 text-muted">{t.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading dark eyebrow="How it works" title={<>Four steps <span className="serif-accent text-violet-3">to start.</span></>} />
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.06} className="rounded-[1.5rem] border border-white/10 p-7">
                <span className="font-mono text-sm text-violet-3">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-white/60">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="FAQ" title="Before you apply." />
        <Faq items={faqs} />
      </section>
    </>
  );
}
