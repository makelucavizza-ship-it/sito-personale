import { MetadataRoute } from "next";
import { getServices } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://lucavizza.it";
  const now = new Date();

  const services: MetadataRoute.Sitemap = getServices().map((s) => ({
    url: `${base}/servizi/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...services,
    { url: `${base}/portfolio`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/chi-sono`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contatti`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/moltecosestrane/privacy`, lastModified: new Date("2026-12-13"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/moltecosestrane/termini`, lastModified: new Date("2026-12-13"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
