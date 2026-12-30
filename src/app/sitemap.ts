import type { MetadataRoute } from "next";
import { PLACES } from "../lib/places";
import { SITE_CONFIG } from "../lib/ruhvion-data";

export default function sitemap(): MetadataRoute.Sitemap {
  // Work and people hold samples for now, so they are left out until the real content is ready.
  return PLACES.filter((place) => !["updates", "people"].includes(place.key)).map((place) => ({
    url: `${SITE_CONFIG.url}${place.path === "/" ? "" : place.path}`,
    changeFrequency: place.path.startsWith("/legal") ? "yearly" : "monthly",
    priority: place.path === "/" ? 1 : /\d$/.test(place.key) ? 0.7 : 0.9,
  }));
}
