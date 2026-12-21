import type { Metadata } from "next";
import { site, companies } from "@/content/site";

export function pageMeta({ title, description, path, image = "/og.png" }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, type: "website", siteName: site.name, locale: "en_IN", images: [{ url: image, width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image] },
  };
}

/** Meta description from whole sentences only, kept under ~160 characters. */
export function metaDesc(...parts: string[]) {
  const sentences = parts.join(" ").match(/[^.!?]+[.!?]+/g) ?? [parts.join(" ")];
  let out = "";
  for (const s of sentences) {
    const next = (out + " " + s.trim()).trim();
    if (next.length > 160) break;
    out = next;
  }
  if (out.length >= 110) return out;
  const all = parts.join(" ").replace(/\s+/g, " ").trim();
  if (all.length <= 160) return all;
  const cut = all.slice(0, 157);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

export const orgId = `${site.url}/#organization`;

export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": orgId,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon-512.png`,
      image: `${site.url}/og.png`,
      description: site.description,
      slogan: site.tagline,
      foundingDate: site.founded,
      email: site.email,
      telephone: `+${site.whatsapp}`,
      numberOfEmployees: { "@type": "QuantitativeValue", minValue: 30 },
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: site.countryCode },
      areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "Country", name: "India" }, "Worldwide"],
      identifier: { "@type": "PropertyValue", propertyID: "Udyam Registration Number", value: site.udyam },
      sameAs: Object.values(site.social),
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: `+${site.whatsapp}`, availableLanguage: ["English"] }],
      knowsAbout: ["Brand identity design", "Packaging design", "UI/UX design", "Website development", "Mobile app development", "Custom software", "DevSecOps", "Cloud migration", "Penetration testing", "AI agents", "Retrieval-augmented generation", "Machine learning", "Computer vision", "Workflow automation", "SEO", "Generative engine optimisation", "Digital marketing"],
      subOrganization: companies.map((c) => ({
        "@type": "Organization",
        "@id": `${site.url}/companies/${c.slug}/#org`,
        name: c.name,
        description: c.pitch,
        url: c.externalUrl ?? `${site.url}/companies/${c.slug}/`,
        parentOrganization: { "@id": orgId },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": orgId },
      inLanguage: "en-IN",
    },
  ],
};
