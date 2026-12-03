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
  ];
}
