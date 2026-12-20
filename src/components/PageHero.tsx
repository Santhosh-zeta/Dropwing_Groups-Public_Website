import Link from "next/link";
import type { ReactNode } from "react";
import { RiseText } from "./motion";
import { JsonLd } from "./JsonLd";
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
    <section className="noise relative overflow-hidden bg-ink pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-40 blur-[120px]" style={{ background: glow }} />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/50">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === all.length - 1 ? <span className="text-white/80" aria-current="page">{c.label}</span> : <Link href={c.href} className="hover:text-white">{c.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mb-6 text-violet-3"><span className="h-px w-6 bg-violet-3" />{eyebrow}</p>
        <h1 className="h-display max-w-5xl text-[2.7rem] sm:text-6xl md:text-7xl">
          <RiseText text={title} />
          {accent && (
            <>
              {" "}
              <RiseText text={accent} className="serif-accent text-violet-3" delay={0.25} />
            </>
          )}
        </h1>
        {lead && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{lead}</div>}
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
