import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { absoluteUrl } from "@/lib/seo";

// Served at /sitemap.xml. URLs derive from NEXT_PUBLIC_SITE_URL (see
// src/lib/seo.ts), so set that to the real production domain before
// submitting the sitemap in Google Search Console.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/shop"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...categories.map((c) => ({
      url: absoluteUrl(`/shop?category=${c.slug}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: absoluteUrl(`/product/${p.id}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
