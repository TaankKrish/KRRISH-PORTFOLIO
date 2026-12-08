import type { MetadataRoute } from "next";
import { getProductionSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getProductionSiteUrl() ?? "http://localhost:3000";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-08T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
