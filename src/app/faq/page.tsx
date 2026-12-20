import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { faqs, services } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Answers about Dropwing Groups: where we're based, what we do, pricing, ownership, NDAs, international clients and each of our services.",
  path: "/faq/",
});

export default function FaqPage() {
  const all = [...faqs, ...services.flatMap((s) => s.faqs.map((f) => ({ q: f.q.includes(s.name) ? f.q : `${s.name}: ${f.q}`, a: f.a })))];
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions," accent="answered." crumbs={[{ href: "/faq/", label: "FAQ" }]} lead="Everything people usually ask before working with us. If your question isn't here, message us." />
      <section className="container-x py-16 sm:py-24">
        <Faq items={all} />
      </section>
      <CtaBand />
    </>
  );
}
