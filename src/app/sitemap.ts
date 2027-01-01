import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { allDocHrefs } from "@/lib/docs/content";

export const dynamic = "force-static";

/** Every public page. Add new routes here (docs pages come from content/docs). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/privacy/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/security/`, changeFrequency: "yearly", priority: 0.3 },
    ...[...allDocHrefs()].map((href) => ({
      url: `${SITE_URL}${href}`,
      changeFrequency: "monthly" as const,
      priority: href === "/docs/" ? 0.8 : 0.6,
    })),
  ];
}
