import { describe, expect, it } from "vitest";
import { articles } from "../../src/content/insights/articles";
import { products } from "../../src/content/products/products";
import { services } from "../../src/content/services/services";
import sitemap from "../../src/app/sitemap";

function expectUniqueSlugs(items: { slug: string }[]) {
  const slugs = items.map((item) => item.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(slugs.every((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))).toBe(true);
}

describe("published content routes", () => {
  it("keeps capability, product and insight slugs unique and URL-safe", () => {
    expectUniqueSlugs(services);
    expectUniqueSlugs(products);
    expectUniqueSlugs(articles);
  });

  it("includes every dynamic content route in the sitemap", () => {
    const urls = new Set(sitemap().map((entry) => entry.url));
    for (const service of services) {
      expect(urls.has(`https://anithium.com/capabilities/${service.slug}`)).toBe(true);
    }
    for (const product of products) {
      expect(urls.has(`https://anithium.com/products/${product.slug}`)).toBe(true);
    }
    for (const article of articles) {
      expect(urls.has(`https://anithium.com/insights/${article.slug}`)).toBe(true);
    }
  });

  it("uses valid publication dates for article metadata", () => {
    for (const article of articles) {
      expect(Number.isNaN(Date.parse(article.publishedAt))).toBe(false);
    }
  });
});
