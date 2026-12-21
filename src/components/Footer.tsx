import Link from "next/link";
import { companies, site, services, waLink } from "@/content/site";
import { Logo } from "./Logo";
import { ArrowUpRight } from "./ui";
import { Year } from "./Year";

const socialLabel: Record<string, string> = { linkedin: "LinkedIn", instagram: "Instagram", facebook: "Facebook", x: "X", youtube: "YouTube" };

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

        <svg aria-hidden viewBox="0 0 1000 132" className="pointer-events-none mt-16 block w-full select-none sm:mt-24">
          <defs>
            <linearGradient id="fw" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text x="0" y="122" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#fw)" className="font-display" style={{ fontSize: 150, fontWeight: 600 }}>
            DROPWING
          </text>
        </svg>

        <div className="mt-6 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-muted-dark md:flex-row md:items-center md:justify-between">
          <p className="md:max-w-[28rem]">
            © <Year initial={year} /> {site.name}. Registered MSME, <span className="whitespace-nowrap">{site.udyam}</span>. Est. {site.founded}, {site.city}.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:shrink-0">
            {Object.entries(site.social).map(([k, v]) => (
              <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                {socialLabel[k] ?? k} <ArrowUpRight className="h-3.5 w-3.5" />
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
