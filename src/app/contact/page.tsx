import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion";
import { WhatsAppIcon, ArrowUpRight } from "@/components/ui";
import { site, waLink } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description: `Start a project with Dropwing Groups. Message us on WhatsApp ${site.whatsappDisplay}, email ${site.email}, or send a brief. Based in Chennai, working worldwide.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's build" accent="something great." crumbs={[{ href: "/contact/", label: "Contact" }]} lead="Tell us a little about your business and what you need. You'll hear back from a real person, not a bot." />
      <section className="container-x grid gap-8 py-16 sm:py-24 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <Suspense fallback={<div className="h-[640px] rounded-[1.75rem] border border-ink/10 bg-white" />}>
            <ContactForm />
          </Suspense>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="group block rounded-[1.75rem] bg-[#0f3d2a] p-8 text-white">
            <WhatsAppIcon className="h-8 w-8 text-[#25D366]" />
            <p className="mt-6 text-sm text-white/60">Fastest reply</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{site.whatsappDisplay}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/70 group-hover:text-white">Chat on WhatsApp <ArrowUpRight /></span>
          </a>
          <a href={`mailto:${site.email}`} className="group block rounded-[1.75rem] border border-ink/10 bg-white p-8">
            <p className="text-sm text-muted">Email</p>
            <p className="mt-1 break-all text-xl font-semibold tracking-tight">{site.email}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted group-hover:text-ink">Write to us <ArrowUpRight /></span>
          </a>
          <div className="rounded-[1.75rem] border border-ink/10 bg-white p-8">
            <p className="text-sm text-muted">Based in</p>
            <p className="mt-1 text-xl font-semibold tracking-tight">{site.city}, {site.region}, {site.country}</p>
            <p className="mt-3 text-sm text-muted">Working with clients across India and internationally, in person or remotely.</p>
            <p className="mt-3 text-sm text-muted">{site.hours}</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
