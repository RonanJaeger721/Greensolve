import type { MetadataRoute } from "next";
import { company, navigation } from "@/config/company";
export default function sitemap(): MetadataRoute.Sitemap {
  return company.website
    ? navigation.map(({ href }) => ({
        url: new URL(href, company.website!).href,
        changeFrequency: "monthly",
        priority: href === "/" ? 1 : 0.7,
      }))
    : [];
}
