import type { MetadataRoute } from "next";
import { articles } from "@/content/insights/articles";
import { services } from "@/content/services/services";
import { products } from "@/content/products/products";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://anithium.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "/capabilities", "/work", "/products", "/approach", "/about", "/insights", "/contact", "/privacy"
  ];
  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : route === "/privacy" ? 0.3 : 0.7
    })),
    ...services.map((service) => ({
      url: `${siteUrl}/capabilities/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6
    })),
    ...products.map((product) => ({
      url: `${siteUrl}/products/${product.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6
    })),
    ...articles.map((article) => ({
      url: `${siteUrl}/insights/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
      lastModified: new Date(article.publishedAt)
    }))
  ];
}
