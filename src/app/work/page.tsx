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
              <div className="group h-full overflow-hidden card-light">
                <div className="relative h-64 overflow-hidden bg-ink sm:h-80">
                  <div aria-hidden className="grid-lines absolute inset-0" />
                  <div aria-hidden className="absolute -right-16 -top-16 h-80 w-80 rounded-full opacity-50 blur-[90px] transition-transform duration-700 group-hover:scale-125" style={{ background: co.accent }} />
                  <div aria-hidden className="absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-violet opacity-30 blur-[90px]" />
                  <p className="glass absolute left-8 top-8 rounded-full px-3 py-1 text-xs text-white/75">{w.category}</p>
                  <div aria-hidden className="absolute inset-x-10 bottom-0 h-[58%] translate-y-6 rounded-t-2xl border border-white/10 bg-ink-3/90 p-4 shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-2">
                    <div className="flex gap-1.5">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />)}</div>
                    <div className="mt-4 grid grid-cols-[0.3fr_1fr] gap-3">
                      <div className="space-y-2">{[0, 1, 2, 3].map((k) => <span key={k} className="block h-2 rounded bg-white/10" />)}</div>
                      <div className="grid grid-cols-3 gap-2">{[0, 1, 2, 3, 4, 5].map((k) => <span key={k} className="h-10 rounded-lg" style={{ background: k === i % 6 ? co.accent : "rgba(255,255,255,0.06)" }} />)}</div>
                    </div>
                  </div>
                </div>
                <div className="p-8 sm:p-10">
                  <p className="text-sm text-muted">{w.client} · <span style={{ color: co.accent }}>{co.name}</span></p>
                  <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{w.title}</h2>
                  <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{w.title}</h2>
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
