import { site, waLink } from "@/content/site";
import { Button, ArrowRight, WhatsAppIcon } from "./ui";
import { Magnetic, Reveal } from "./motion";

export function CtaBand({ title = "Tell us what you need.", accent = "We'll take it from there." }: { title?: string; accent?: string }) {
  return (
    <section className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="noise relative overflow-hidden rounded-[2rem] bg-violet px-6 py-20 text-white sm:px-12 sm:py-28">
        <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/20 blur-[100px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/emblem-white.webp" alt="" aria-hidden className="pointer-events-none absolute -bottom-16 -right-10 h-[22rem] w-auto opacity-[0.08] sm:h-[30rem]" />
        <Reveal className="relative max-w-3xl">
          <h2 className="h-display text-[2.6rem] sm:text-6xl md:text-7xl">
            {title} <span className="serif-accent text-white/80">{accent}</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            A short call or a WhatsApp message is all it takes. You get a written plan and a fixed quote, with no obligation.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <Button href="/contact/" variant="light">
                Start a project <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Magnetic>
            <Button href={waLink()} external variant="ghost">
              <WhatsAppIcon className="h-5 w-5" /> {site.whatsappDisplay}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
