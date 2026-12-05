import { describe, expect, it } from "vitest";
import { calculateBrazilClt } from "./brazil-clt";

describe("Brazil monthly CLT 2026", () => {
  it("zeroes IRRF at R$5,000 under Lei 15.270", () => {
    const result = calculateBrazilClt({ monthlyGross: 5000, dependents: 0 });
    expect(result.inss).toBe(501.51);
    expect(result.deductionUsed).toBe("simplified");
    expect(result.deductionAmount).toBe(607.2);
    expect(result.irrF).toBe(0);
    expect(result.monthlyNet).toBe(4498.49);
    expect(result.annualGross).toBe(60000);
    expect(result.annualNet).toBeCloseTo(4498.49 * 12, 6);
  });

  it("uses legal INSS plus dependent deduction at R$8,000", () => {
    const result = calculateBrazilClt({ monthlyGross: 8000, dependents: 1 });
    expect(result.inss).toBe(921.51);
    expect(result.deductionUsed).toBe("legal");
    expect(result.deductionAmount).toBe(1111.1);
    expect(result.irrF).toBeGreaterThan(0);
    expect(result.monthlyNet).toBeCloseTo(
      8000 - result.inss - result.irrF,
      6
    );
  });
});
