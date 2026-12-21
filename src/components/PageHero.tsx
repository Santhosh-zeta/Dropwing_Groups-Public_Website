import Link from "next/link";
import type { ReactNode } from "react";
import { RiseText } from "./motion";
import { JsonLd } from "./JsonLd";
import { Wings } from "./Wings";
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
    <section className="noise relative overflow-hidden rounded-b-[2rem] bg-ink pb-20 pt-36 text-white sm:rounded-b-[3rem] sm:pb-28 sm:pt-48">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 h-[640px] w-[640px] animate-aurora rounded-full opacity-50 blur-[130px]" style={{ background: glow }} />
      <Wings className="pointer-events-none absolute -right-[30%] top-6 w-[110%] opacity-40 sm:-right-[12%] sm:w-[70%] lg:-right-[6%] lg:w-[58%]" delay={0.1} />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-12">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/45">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-white/30" />}
                {i === all.length - 1 ? <span className="text-white/80" aria-current="page">{c.label}</span> : <Link href={c.href} className="transition-colors hover:text-white">{c.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mb-7 text-violet-3"><span className="h-px w-6 bg-violet-3" />{eyebrow}</p>
        <h1 className="h-display max-w-5xl text-[2.9rem] sm:text-7xl lg:text-[6.2rem]">
          <RiseText text={title} />
          {accent && (
            <>
              {" "}
              <RiseText text={accent} className="serif-accent text-gradient pr-[0.06em]" delay={0.2} />
            </>
          )}
        </h1>
        {lead && <div className="mt-9 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">{lead}</div>}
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
