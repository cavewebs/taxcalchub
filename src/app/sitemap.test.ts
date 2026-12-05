import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  it("emits www URLs with trailing slashes", () => {
    expect(urls.length).toBeGreaterThan(50);
    for (const url of urls) {
      expect(url.startsWith("https://www.taxcalcbase.com/")).toBe(true);
      expect(url.endsWith("/")).toBe(true);
      expect(url).not.toMatch(/^https:\/\/taxcalcbase\.com\//);
    }
  });

  it("includes the pages that were missing or 404 on the live site", () => {
    expect(urls).toContain("https://www.taxcalcbase.com/about/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/salary/");
    expect(urls).toContain("https://www.taxcalcbase.com/freelance/freelance-rate/");
    expect(urls).toContain("https://www.taxcalcbase.com/salary/salary-after-tax/us/california/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/salary/alabama-new-york/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/salary/germany-uk/");
  });

  it("includes privacy and terms as their own URLs", () => {
    expect(urls).toContain("https://www.taxcalcbase.com/privacy/");
    expect(urls).toContain("https://www.taxcalcbase.com/terms/");
  });
});
