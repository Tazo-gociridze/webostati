import type { MetadataRoute } from "next";
import { BASE_URL } from "./[locale]/layout";

const LOCALES = ["ka", "ru", "en"] as const;
const PAGES = [
  { path: "",          priority: 1.0, changeFrequency: "weekly"  },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cases",    priority: 0.8, changeFrequency: "monthly" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return LOCALES.flatMap((locale) =>
    PAGES.map(({ path, priority, changeFrequency }) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    }))
  );
}
