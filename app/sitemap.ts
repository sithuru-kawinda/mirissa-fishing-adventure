import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { navItems, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...navItems.map((n) => n.href), "/booking"].map((r) => ({
    url: `${site.url}${r === "/" ? "" : r}`,
    changeFrequency: "monthly" as const,
    priority: r === "/" ? 1 : r === "/packages" || r === "/booking" ? 0.9 : 0.6,
  }));
  const details = packages.map((p) => ({
    url: `${site.url}/packages/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...details];
}
