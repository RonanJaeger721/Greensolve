import type { MetadataRoute } from "next";
import { company } from "@/config/company";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(process.env.PUBLIC_LAUNCH === "true"
        ? { allow: "/", disallow: "/api/" }
        : { disallow: "/" }),
    },
    ...(company.website
      ? { sitemap: new URL("/sitemap.xml", company.website).href }
      : {}),
  };
}
