import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Dropwing Groups collects, uses and protects the information you share through this website, our contact form, WhatsApp and email.", path: "/privacy/" });

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy." crumbs={[{ href: "/privacy/", label: "Privacy" }]} lead="Last updated: December 2026" />
      <section className="container-x prose-legal max-w-3xl py-16 sm:py-24">
        <p>This policy explains how {site.name} ({site.city}, {site.country}) handles information you share with us through this website, WhatsApp and email.</p>
        <h2>What we collect</h2>
        <ul>
          <li>Details you send us: your name, business name, email, phone number and message.</li>
          <li>Basic technical information your browser sends, such as pages visited, kept by our hosting provider for security and performance.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry and prepare a proposal or quote.</li>
          <li>To deliver and support projects you engage us for.</li>
          <li>We do not sell your information or use it for unrelated marketing.</li>
        </ul>
        <h2>Sharing</h2>
        <p>Your information is shared only within the companies of {site.name} that work on your request, and with service providers we use to run our business (for example email and hosting), under appropriate confidentiality.</p>
        <h2>Retention and your rights</h2>
        <p>We keep enquiry details only as long as needed for the purpose above or as required by law. You can ask us to see, correct or delete your information at any time by writing to {site.email}.</p>
        <h2>Contact</h2>
        <p>Questions about privacy: {site.email}.</p>
      </section>
    </>
  );
}
