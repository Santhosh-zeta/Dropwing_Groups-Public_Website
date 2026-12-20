import type { MetadataRoute } from "next";
import { companies, services, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    ["/", 1],
    ["/companies/", 0.9],
    ["/services/", 0.9],
    ["/industries/", 0.8],
    ["/work/", 0.7],
    ["/about/", 0.7],
    ["/careers/", 0.6],
    ["/contact/", 0.8],
    ["/faq/", 0.6],
    ["/privacy/", 0.2],
    ["/terms/", 0.2],
    ...companies.map((c) => [`/companies/${c.slug}/`, 0.8]),
    ...services.map((s) => [`/services/${s.slug}/`, 0.8]),
  ] as [string, number][];
  return paths.map(([p, priority]) => ({ url: site.url + p, lastModified: now, changeFrequency: "monthly", priority }));
}
