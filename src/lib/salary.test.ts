import { describe, expect, it } from "vitest";
import { getCountryBySlug } from "@/data/countries";
import { calculateSalaryBreakdown, describeIncomeTaxSample } from "./salary";

describe("UK 2026/27 sample at £50,000", () => {
  const uk = getCountryBySlug("uk")!;

  it("charges £7,486 of income tax", () => {
    const result = calculateSalaryBreakdown(uk, 50000);
    expect(result.allowance).toBe(12570);
    expect(result.taxable).toBe(37430);
    expect(Math.round(result.incomeTax)).toBe(7486);
    expect(result.taxBracketLabel).toBe("Basic (20%)");
  });

  it("describes the sample from the engine without a negative band", () => {
    const copy = describeIncomeTaxSample(uk, 50000);
    expect(copy).toContain("Total income tax £7,486");
    expect(copy).not.toMatch(/£−/);
    expect(copy).not.toMatch(/£-/);
  });
});

describe("US 2026 federal model", () => {
  const us = getCountryBySlug("us")!;

  it("uses the 2026 standard deduction and Social Security wage base", () => {
    expect(us.personalAllowance).toBe(16100);
    expect(us.socialSecurityBrackets[0]?.max).toBe(184500);
    expect(us.taxYear).toBe("2026");
  });
});

describe("Australia 2026-27", () => {
  const au = getCountryBySlug("australia")!;

  it("uses the 15% first taxable band", () => {
    expect(au.taxYear).toBe("2026-27");
    const firstTaxable = au.taxBrackets.find((bracket) => bracket.rate > 0);
    expect(firstTaxable?.rate).toBe(0.15);
    expect(firstTaxable?.min).toBe(18200);
  });
});
