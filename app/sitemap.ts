import type { MetadataRoute } from "next";
import { LEGAL_DOCS } from "@/lib/legal";
import { siteUrl } from "@/lib/seo";

const lastModified = new Date("2026-12-03T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl(),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: siteUrl("/register"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: siteUrl("/login"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: siteUrl("/legal"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...LEGAL_DOCS.map((doc) => ({
      url: siteUrl(`/legal/${doc.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
