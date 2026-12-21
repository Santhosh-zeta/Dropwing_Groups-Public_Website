import Link from "next/link";
import { companies, site, services, waLink } from "@/content/site";
import { Logo } from "./Logo";
import { ArrowUpRight } from "./ui";
import { Year } from "./Year";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="noise relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute bottom-[-30%] left-1/2 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet opacity-25 blur-[160px]" />
      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-muted-dark">
              Four companies, one team: brand design, software, AI automation and digital marketing for businesses in Chennai and around the world.
            </p>
            <div className="mt-8 space-y-2 text-[0.95rem]">
              <a className="link-underline block w-fit text-white" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="link-underline block w-fit text-white" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsappDisplay}</a>
              <p className="text-muted-dark">{site.city}, {site.region}, {site.country}</p>
            </div>
          </div>
          <FooterCol title="Companies" links={companies.map((c) => ({ href: `/companies/${c.slug}/`, label: c.name }))} />
          <FooterCol title="Popular services" links={services.filter((_, i) => [0, 4, 5, 9, 10, 12].includes(i)).map((s) => ({ href: `/services/${s.slug}/`, label: s.name }))} />
          <FooterCol
            title="Group"
            links={[
              { href: "/about/", label: "About us" },
              { href: "/industries/", label: "Industries" },
              { href: "/work/", label: "Our work" },
              { href: "/careers/", label: "Careers & internships" },
              { href: "/contact/", label: "Contact" },
              { href: "/faq/", label: "FAQ" },
            ]}
          />
        </div>

        <div aria-hidden className="pointer-events-none mt-16 select-none sm:mt-24 bg-gradient-to-b from-white/25 to-white/0 bg-clip-text text-center font-display text-[15vw] font-semibold leading-[0.85] tracking-[0.02em] text-transparent lg:text-[12.5rem]">
          DROPWING
        </div>

        <div className="mt-6 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-muted-dark md:flex-row md:items-center md:justify-between">
          <p>
            © <Year initial={year} /> {site.name}. Registered MSME, {site.udyam}. Est. {site.founded}, {site.city}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {Object.entries(site.social).map(([k, v]) => (
              <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 capitalize hover:text-white">
                {k} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            <Link href="/privacy/" className="hover:text-white">Privacy</Link>
            <Link href="/terms/" className="hover:text-white">Terms</Link>
            <a href="#main" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/80 transition-colors hover:border-white/40 hover:text-white">
              Back to top <ArrowUpRight className="h-3.5 w-3.5 -rotate-45 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow text-white/40">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-underline text-[0.95rem] text-white/80 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
