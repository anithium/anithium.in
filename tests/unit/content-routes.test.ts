import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { articles } from "../../src/content/insights/articles";
import { products } from "../../src/content/products/products";
import { services } from "../../src/content/services/services";
import sitemap from "../../src/app/sitemap";
import { footerNavigation, siteNavigation } from "../../src/config/navigation";

function expectUniqueSlugs(items: { slug: string }[]) {
  const slugs = items.map((item) => item.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(slugs.every((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))).toBe(true);
}

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : /\.(tsx|ts)$/.test(entry.name) ? [path] : [];
  });
}

describe("published content routes", () => {
  it("keeps capability, product and insight slugs unique and URL-safe", () => {
    expectUniqueSlugs(services);
    expectUniqueSlugs(products);
    expectUniqueSlugs(articles);
  });

  it("includes every published route in the sitemap", () => {
    const urls = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
    const expected = [
      "/", "/capabilities", "/work", "/products", "/approach", "/about", "/insights", "/contact", "/privacy",
      ...services.map((item) => `/capabilities/${item.slug}`),
      ...products.map((item) => `/products/${item.slug}`),
      ...articles.map((item) => `/insights/${item.slug}`)
    ];
    for (const route of expected) expect(urls.has(route), `Missing sitemap route: ${route}`).toBe(true);
  });

  it("keeps header and footer navigation pointed at published routes", () => {
    const publishedRoutes = new Set([
      "/", "/capabilities", "/work", "/products", "/approach", "/about", "/insights", "/contact", "/privacy"
    ]);
    expect(siteNavigation.map((item) => item.href)).toEqual([
      "/capabilities", "/work", "/products", "/insights", "/approach", "/about"
    ]);
    for (const item of [...siteNavigation, ...footerNavigation]) {
      if (item.href.startsWith("/")) expect(publishedRoutes.has(item.href)).toBe(true);
    }
  });

  it("validates static internal hrefs across app pages and shared components", () => {
    const routeSet = new Set([
      "/", "/capabilities", "/work", "/products", "/approach", "/about", "/insights", "/contact", "/privacy"
    ]);
    const dynamicPrefixes = ["/capabilities/", "/products/", "/insights/"];
    const files = [...sourceFiles(join(process.cwd(), "src/app")), ...sourceFiles(join(process.cwd(), "src/components"))];
    const hrefPattern = /(?:href|canonical)\s*[:=]\s*["'](\/[^"'?#]*)["']/g;
    const discovered = new Set<string>();

    for (const file of files) {
      const source = readFileSync(file, "utf8");
      for (const match of source.matchAll(hrefPattern)) discovered.add(match[1]);
    }

    expect(discovered.size).toBeGreaterThan(0);
    for (const href of discovered) {
      const valid = routeSet.has(href) || dynamicPrefixes.some((prefix) => href.startsWith(prefix));
      expect(valid, `Unpublished internal link "${href}" found in source`).toBe(true);
    }
  });

  it("uses valid publication dates for article metadata", () => {
    for (const article of articles) {
      expect(Number.isNaN(Date.parse(article.publishedAt))).toBe(false);
    }
  });
  it("keeps core keyboard and assistive-technology affordances in place", () => {
    const header = readFileSync(join(process.cwd(), "src/components/layout/site-header.tsx"), "utf8");
    const home = readFileSync(join(process.cwd(), "src/app/page.tsx"), "utf8");
    const form = readFileSync(join(process.cwd(), "src/components/forms/contact-form.tsx"), "utf8");
    const styles = readFileSync(join(process.cwd(), "src/styles/globals.css"), "utf8");

    expect(header).toMatch(/Skip to main content/);
    expect(header).toMatch(/aria-label="Main navigation"/);
    expect(header).toMatch(/aria-label="Mobile navigation"/);
    expect(header).toMatch(/aria-controls="mobile-navigation"/);
    expect(home).toMatch(/<main id="main-content"/);
    expect(form).toMatch(/aria-busy=/);
    expect(form).toMatch(/aria-live=/);
    expect(form).toMatch(/aria-describedby=/);
    expect(styles).toMatch(/prefers-reduced-motion: reduce/);
    expect(styles).toMatch(/:focus-visible/);
  });
});
