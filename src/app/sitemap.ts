import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/holdings", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/systems", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/growth", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/work", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
