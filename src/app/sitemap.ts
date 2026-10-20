import type { MetadataRoute } from "next";
import { coursePages } from "@/data/coursePages";
import { SITE_URL } from "@/data/site";

/** Indexable routes only; /v2 is a noindex design variation. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    ...coursePages.map((c) => ({
      url: `${SITE_URL}/${c.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
