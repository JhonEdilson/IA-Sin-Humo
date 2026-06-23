import type { MetadataRoute } from "next";
import { lessons } from "@/lib/curriculum";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/completado", "/privacidad"];
  const lessonPaths = lessons.map((l) => `/leccion/${l.slug}`);
  return [...staticPaths, ...lessonPaths].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));
}
