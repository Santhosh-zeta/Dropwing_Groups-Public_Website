import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/motion";
import { companies, work } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work",
  description: "Selected projects from Dropwing Groups: operations platforms, logistics software, ordering apps and brand identities, built by Fenixa Solutions and Dropwing Design Studio.",
  path: "/work/",
});

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work" title="Real projects," accent="real businesses." crumbs={[{ href: "/work/", label: "Work" }]} lead="A selection of what the group has designed and built. Some clients prefer not to be named, so we describe the work rather than the logo." />
      <section className="container-x grid gap-4 py-20 sm:py-28 md:grid-cols-2">
        {work.map((w, i) => {
          const co = companies.find((c) => c.slug === w.company)!;
          return (
            <Reveal key={w.title} delay={(i % 2) * 0.08} as="article">
              <div className="group h-full overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white">
                <div className="relative h-64 overflow-hidden bg-ink sm:h-80">
                  <div aria-hidden className="grid-lines absolute inset-0" />
                  <div aria-hidden className="absolute -right-16 -top-16 h-80 w-80 rounded-full opacity-50 blur-[90px] transition-transform duration-700 group-hover:scale-125" style={{ background: co.accent }} />
                  <div aria-hidden className="absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-violet opacity-30 blur-[90px]" />
                  <p className="absolute left-8 top-8 rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">{w.category}</p>
                  <h2 className="absolute bottom-8 left-8 right-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{w.title}</h2>
                </div>
                <div className="p-8 sm:p-10">
                  <p className="text-sm text-muted">{w.client} · <span style={{ color: co.accent }}>{co.name}</span></p>
                  <p className="mt-4 text-lg leading-relaxed">{w.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {w.tags.map((t) => (
                      <li key={t} className="rounded-full bg-paper-2 px-3 py-1.5 text-sm">{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>
      <CtaBand title="Your project could be next." accent="Let's talk." />
    </>
  );
}
