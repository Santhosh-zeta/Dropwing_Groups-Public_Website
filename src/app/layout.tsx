import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/cinzel/600.css";
import "./globals.css";
import { site, waLink } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/motion";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/ui";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorRing } from "@/components/CursorRing";

// Set NEXT_PUBLIC_PREVIEW=1 when building for preview.dropwinggroups.com so it never competes with the live site in search.
const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Design, Software, AI & Marketing in Chennai`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  keywords: ["Dropwing Groups", "digital agency Chennai", "website development Chennai", "branding agency Chennai", "app development India", "AI automation", "SEO company Chennai", "Fenixa Solutions", "PerSyniX", "Grovia", "Dropwing Design Studio"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title: `${site.name} | One group. Every capability your business needs.`, description: site.description, locale: "en_IN", images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/og.png"] },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }], apple: "/apple-touch-icon.png" },
  manifest: "/site.webmanifest",
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var h=document.documentElement;if(/[?&]qa(=|&|$)/.test(location.search))h.classList.add('qa','seen');if(sessionStorage.getItem('dw-seen'))h.classList.add('seen');else sessionStorage.setItem('dw-seen','1')}catch(e){}` }} />
      </head>
      <body>
        <div className="intro" aria-hidden>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/emblem-white.webp" alt="" />
            <span>DROPWING GROUPS</span>
          </div>
        </div>
        <SmoothScroll />
        <ScrollProgress />
        <CursorRing />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Dropwing Groups on WhatsApp"
            className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-7 w-7" />
          </a>
        </MotionProvider>
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
