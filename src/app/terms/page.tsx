import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms of Use", description: "The terms that apply when you use the Dropwing Groups website, including content, intellectual property, links and liability.", path: "/terms/" });

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use." crumbs={[{ href: "/terms/", label: "Terms" }]} lead="Last updated: December 2026" />
      <section className="container-x prose-legal max-w-3xl py-16 sm:py-24">
        <p>These terms cover your use of dropwinggroups.com, operated by {site.name}, {site.city}, {site.country} (registered MSME {site.udyam}).</p>
        <h2>Website content</h2>
        <p>The content on this website is for general information about our companies and services. It is not an offer. Every project is governed by its own written proposal or agreement, which takes precedence over anything on this site.</p>
        <h2>Intellectual property</h2>
        <p>The {site.name} name, emblem, company names and logos, and the design and text of this website belong to {site.name} or its companies. Please do not reuse them without permission.</p>
        <h2>Links</h2>
        <p>We link to other websites, including our companies&apos; own sites, for convenience. We are not responsible for the content of third-party sites.</p>
        <h2>Liability</h2>
        <p>We work hard to keep this website accurate and available, but we cannot guarantee it is always error-free or uninterrupted.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India, with courts at Chennai, Tamil Nadu having jurisdiction.</p>
        <h2>Contact</h2>
        <p>{site.email}</p>
      </section>
    </>
  );
}
