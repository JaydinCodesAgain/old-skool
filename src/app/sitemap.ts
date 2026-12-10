import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/business-development",
    "/academy",
    "/reach",
    "/subsidiaries",
    "/services/old-s-green",
    "/services/hop-n-drop",
    "/services/gcwr",
    "/services/waste-recycling",
    "/it-partnerships",
    "/courses",
    "/experience",
    "/contact",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services/") ? 0.9 : 0.85,
  }));
}
