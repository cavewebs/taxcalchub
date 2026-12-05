import { describe, expect, it } from "vitest";
import { buildCanonical, countrySalaryTitle, pageMetadata } from "./seo";
import { SITE_URL } from "./site";

describe("buildCanonical", () => {
  it("uses the www host and a trailing slash", () => {
    expect(buildCanonical("/")).toBe("https://www.taxcalcbase.com/");
    expect(buildCanonical("/about")).toBe("https://www.taxcalcbase.com/about/");
    expect(buildCanonical("/salary/salary-after-tax/uk/")).toBe(
      "https://www.taxcalcbase.com/salary/salary-after-tax/uk/"
    );
  });

  it("does not use the apex host", () => {
    expect(buildCanonical("/privacy")).not.toContain("://taxcalcbase.com/");
    expect(buildCanonical("/privacy")).toContain("://www.taxcalcbase.com/");
  });
});

describe("pageMetadata", () => {
  it("sets a self-canonical and matching Open Graph URL", () => {
    const metadata = pageMetadata({
      title: "Privacy Policy",
      description: "How TaxCalcBase handles data.",
      path: "/privacy",
    });
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/privacy/`);
    expect(metadata.openGraph?.url).toBe(`${SITE_URL}/privacy/`);
    expect(metadata.openGraph?.title).toBe("Privacy Policy");
    expect(metadata.openGraph?.images).toEqual([
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TaxCalcBase – free salary, tax and freelance calculators",
      },
    ]);
  });
});

describe("countrySalaryTitle", () => {
  it("year-stamps UK and US with short names", () => {
    expect(
      countrySalaryTitle({ slug: "uk", name: "United Kingdom", taxYear: "2026-27" })
    ).toBe("UK Salary After Tax Calculator 2026/27");
    expect(
      countrySalaryTitle({ slug: "us", name: "United States", taxYear: "2026" })
    ).toBe("US Salary After Tax Calculator 2026");
  });
});
