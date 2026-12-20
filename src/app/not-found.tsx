import Link from "next/link";
import { Button, ArrowRight } from "@/components/ui";
import { nav } from "@/content/site";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="noise relative flex min-h-[90svh] items-center overflow-hidden bg-ink pt-24 text-white">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-x relative">
        <p className="font-mono text-violet-3">404</p>
        <h1 className="h-display mt-4 text-5xl sm:text-7xl">This page flew <span className="serif-accent text-violet-3">elsewhere.</span></h1>
        <p className="mt-6 max-w-lg text-lg text-white/60">The page you were looking for has moved or no longer exists. These might help:</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-white/50">{n.label}</Link>
          ))}
        </div>
        <div className="mt-10"><Button href="/">Back to home <ArrowRight /></Button></div>
      </div>
    </section>
  );
}
