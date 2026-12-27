import type { MetadataRoute } from "next";
import { SITE } from "@/data/jsonld";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE}/work/sebastian.jpg`],
    },
    ...["projects", "experience", "stack"].map((path) => ({
      url: `${SITE}/${path}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
