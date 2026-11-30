import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/shared/utils/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/_next/static/", "/_next/image/"],
        disallow: [
          "/api/",
          "/admin",
          "/dashboard",
          "/analytics",
          "/lessons",
          "/tests",
          "/profile",
          "/avatar-shop",
          "/seasonal-event",
          "/leaderboard",
          "/login",
          "/register",
        ],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
