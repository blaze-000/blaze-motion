import type { MetadataRoute } from "next";
import { presets } from "@/lib/registry";
import { canonical } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: canonical("/"), changeFrequency: "weekly", priority: 1 },
    { url: canonical("/components"), changeFrequency: "weekly", priority: 0.8 },
    {
      url: canonical("/config-generator"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...presets.map((preset) => ({
      url: canonical(`/components/${preset.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
