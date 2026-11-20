import type { MetadataRoute } from "next";

import { site } from "@/lib/site";
import { packages } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about/", "/packages/", "/transport/", "/gallery/", "/contact/"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "/" ? 1 : 0.8,
  }));
  const tours = packages.map((p) => ({
    url: `${site.url}/packages/${p.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...tours];
}
