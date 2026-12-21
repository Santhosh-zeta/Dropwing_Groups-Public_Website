import Link from "next/link";
import type { ReactNode } from "react";
import { RiseText } from "./motion";
import { JsonLd } from "./JsonLd";
import { EmblemField } from "./EmblemField";
import { site } from "@/content/site";

export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  crumbs,
  children,
  glow = "#5b2bd6",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: ReactNode;
  crumbs: { href: string; label: string }[];
  children?: ReactNode;
  glow?: string;
}) {
  const all = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <section className="noise relative overflow-hidden rounded-b-[2rem] bg-ink pb-14 pt-28 text-white sm:rounded-b-[3rem] sm:pb-28 sm:pt-48">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 h-[640px] w-[640px] animate-aurora rounded-full opacity-50 blur-[130px]" style={{ background: glow }} />
      <EmblemField className="absolute -right-[18%] top-16 h-[300px] w-[300px] opacity-40 sm:-right-[6%] sm:top-24 sm:h-[440px] sm:w-[440px] sm:opacity-60 lg:right-[2%] lg:top-28 lg:h-[540px] lg:w-[540px] lg:opacity-60" density={0.7} intensity={0.85} />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-8 sm:mb-12">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/45">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-white/30" />}
                {i === all.length - 1 ? <span className="text-white/80" aria-current="page">{c.label}</span> : <Link href={c.href} className="transition-colors hover:text-white">{c.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mb-5 text-violet-3 sm:mb-7"><span className="h-px w-6 bg-violet-3" />{eyebrow}</p>
        <h1 className="h-display max-w-5xl text-h1">
          <RiseText text={title} />
          {accent && (
            <>
              {" "}
              <RiseText text={accent} className="serif-accent text-gradient pr-[0.06em]" delay={0.2} />
            </>
          )}
        </h1>
        {lead && <div className="mt-8 max-w-2xl text-lead text-white/65">{lead}</div>}
        {children}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: site.url + c.href })),
        }}
      />
    </section>
  );
}
