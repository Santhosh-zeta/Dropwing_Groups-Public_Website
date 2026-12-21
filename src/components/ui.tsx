import Link from "next/link";
import type { ReactNode } from "react";
import { BlurIn } from "./motion";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={cn("h-4 w-4", className)}>
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={cn("h-4 w-4", className)}>
      <path d="M6 14 14 6m0 0H7.5M14 6v6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("h-4 w-4", className)} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.05c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.56.79 1.92.86 2.06.07.14.11.3.02.48-.09.18-.14.3-.27.46l-.41.48c-.14.14-.28.29-.12.57.16.27.72 1.19 1.55 1.93 1.07.95 1.97 1.24 2.25 1.38.27.14.44.12.6-.07.16-.18.7-.81.88-1.09.18-.27.37-.23.62-.14.25.09 1.6.75 1.87.89.27.14.46.2.52.32.07.11.07.66-.17 1.33Z" />
    </svg>
  );
}

const ICONS: Record<string, string> = {
  contact: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  quote: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  key: "M15 9a4 4 0 1 1-3.9 4.9L4 14v3h3v2h3l1.1-1.1M15 9h.01",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4",
  support: "M4 13a8 8 0 0 1 16 0M4 13v3a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2Zm16 0v3a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2ZM17 18c0 2-2 3-5 3",
  check: "m5 12.5 4.5 4.5L19 7.5",
  "brand-identity": "M12 20 5 13l7-10 7 10-7 7ZM12 3v8M12 13.5h.01",
  "social-media-creatives": "M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M9 9h.01",
  "print-and-event-design": "M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z",
  "ui-ux-design": "M4 4h16v16H4zM4 9h16M9 9v11",
  "website-development": "M3 5h18v14H3zM3 9h18M6.5 7h.01M9 7h.01",
  "mobile-app-development": "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM11 18h2",
  "custom-software-and-saas": "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
  "cloud-and-devops": "M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9Z",
  cybersecurity: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6ZM9 12l2 2 4-4",
  "workflow-automation": "M4 5h6v6H4zM14 13h6v6h-6zM10 8h4a3 3 0 0 1 3 3v2",
  "ai-chatbots-and-assistants": "M4 5h16v11H9l-5 4ZM9 10.5h.01M12 10.5h.01M15 10.5h.01",
  "ai-and-data-solutions": "M5 20v-8M10 20V5M15 20v-6M20 20V9",
  "seo-and-geo": "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4M8 11l2 2 4-4",
  "google-and-meta-ads": "M4 10v4h3l6 4V6l-6 4ZM17 9a4 4 0 0 1 0 6",
  "social-media-marketing": "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z",
  "google-business-profile": "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  "packaging-design": "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",
  "pitch-decks": "M4 4h16v11H4zM12 15v5M8 20h8M8 11l3-3 2 2 3-3",
  "motion-and-video": "M4 6h12v12H4zM16 10l4-2.5v9L16 14",
  "illustration-and-icons": "M4 20l4-1 11-11-3-3L5 16zM14 7l3 3",
  devsecops: "M12 3l7 3v5c0 4-3 7-7 8.5C8 18 5 15 5 11V6zM9 11.5h6M12 8.5v6",
  "cloud-migration": "M7 17a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 8a4.5 4.5 0 0 1 .5 9M12 12v8M9 17l3 3 3-3",
  "security-testing": "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4M11 8v3M11 14h.01",
  "api-integrations": "M7 8a3 3 0 1 0 0 .01M17 16a3 3 0 1 0 0 .01M9.5 9.5l5 5M17 5v6M7 13v6",
  "ecommerce-development": "M4 5h2l2 10h10l2-7H7M10 19h.01M17 19h.01",
  "maintenance-and-support": "M14.5 5.5a4 4 0 0 0-5 5L4 16v4h4l5.5-5.5a4 4 0 0 0 5-5L16 12l-4-4z",
  "ai-agents": "M8 8h8v8H8zM12 4v4M12 16v4M4 12h4M16 12h4M10.5 11h.01M13.5 11h.01",
  "rag-assistants": "M5 4h10l4 4v12H5zM15 4v4h4M8 12h8M8 16h5",
  "ai-integration": "M8 4v4M16 4v4M6 8h12v4a6 6 0 0 1-12 0zM12 18v3",
  "machine-learning": "M5 18l4-6 4 3 6-9M5 6h.01M19 18h.01",
  "computer-vision": "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  "content-and-copywriting": "M5 19h14M7 15l9-9 3 3-9 9H7z",
  "email-and-whatsapp-marketing": "M4 6h16v12H4zM4 7l8 6 8-6",
  "analytics-and-tracking": "M4 20V4M4 20h16M8 16l3-4 3 2 5-6",
  "reviews-and-reputation": "M12 4l2.4 5 5.6.6-4.2 3.8 1.2 5.6L12 16.3 7 19l1.2-5.6L4 9.6 9.6 9z",
  "creator-campaigns": "M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 20a7 7 0 0 1 14 0M19 4l1 2M21 9h-2",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
};
export const principleIcons = ["contact", "quote", "key", "lock", "search", "support"];

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={cn("h-5 w-5", className)}>
      <path d={ICONS[name] ?? ICONS.spark} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "dark" | "ghost" | "ghost-dark";
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", className, external }: BtnProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-4 text-[0.95rem] font-medium transition-all duration-300 will-change-transform active:scale-[0.98]";
  const styles = {
    primary: "btn-shine bg-gradient-to-b from-[#7c55ea] to-violet text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_14px_40px_-12px_rgba(91,43,214,0.9)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_50px_-12px_rgba(124,85,234,1)]",
    light: "bg-white text-ink hover:bg-paper-2",
    dark: "bg-ink text-white hover:bg-ink-3",
    ghost: "border border-white/15 bg-white/[0.04] text-white backdrop-blur hover:border-white/40 hover:bg-white/10",
    "ghost-dark": "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.03]",
  }[variant];
  const inner = (
    <>
      {children}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(base, styles, className)}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, styles, className)}>
      {inner}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  dark,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-5", dark ? "text-violet-3" : "text-violet")}>
          <span className={cn("h-px w-6", dark ? "bg-violet-3" : "bg-violet")} />
          {eyebrow}
        </p>
      )}
      <BlurIn className={cn("h-display text-h2", dark ? "text-white" : "text-ink")}>{title}</BlurIn>
      {lead && <p className={cn("mt-6 max-w-2xl text-lead", dark ? "text-muted-dark" : "text-muted", align === "center" && "mx-auto max-w-2xl")}>{lead}</p>}
    </div>
  );
}
