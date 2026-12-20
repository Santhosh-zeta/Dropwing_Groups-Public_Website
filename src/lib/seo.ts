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
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: `+${site.whatsapp}`, availableLanguage: ["English", "Tamil", "Hindi"] }],
      knowsAbout: ["Brand identity design", "Website development", "Mobile app development", "Custom software", "Cybersecurity", "AI automation", "Chatbots", "SEO", "Generative engine optimisation", "Digital marketing"],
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
