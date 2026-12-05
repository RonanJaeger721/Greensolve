import type { Metadata } from "next";
import { company } from "@/config/company";
export function pageMetadata(
  title: string,
  description: string,
  path = "/",
): Metadata {
  return {
    title,
    description,
    alternates: company.website
      ? { canonical: new URL(path, company.website).href }
      : undefined,
    openGraph: {
      title: `${title} | Greensolve`,
      description,
      type: "website",
      ...(company.website ? { url: new URL(path, company.website).href } : {}),
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}
