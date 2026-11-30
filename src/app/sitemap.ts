import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/shared/utils/seo";

// Revalidate daily so search engines get fresh lastModified timestamps
export const revalidate = 60 * 60 * 24;

const PUBLIC_PATHS: string[] = ["/", "/login", "/register"];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().origin;
  const lastModified = new Date();

  return PUBLIC_PATHS.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.5,
  }));
}
