import { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { pastries } from "@/lib/pastries";

const BASE = "https://www.skatulaslatkog.com";
const locales = ["hr", "en"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/privacy-policy"];
  const categoryPages = categories.map((c) => `/galerija/${c.slug}`);
  const pastryPages = pastries.map((p) => `/kolaci/${p.slug}`);

  const allPages = [...staticPages, ...categoryPages, ...pastryPages];

  return allPages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${BASE}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : page.startsWith("/galerija") ? 0.8 : 0.6,
    }))
  );
}
