import { describe, expect, it } from "vitest";
import { getCountryBySlug } from "@/data/countries";
import { getProvinceByCode } from "@/data/canada-provinces";
import { franceEmployeeSocial, franceFraisProfessionnels } from "./france-social";
import { germanyAnnualTax } from "./germany-est";
import { italyIrpefAfterCredits } from "./italy-irpef";
import { japanEmploymentTax } from "./japan-tax";
import { mexicoImssWorker } from "./mexico-imss";
import { netherlandsBox1Tax } from "./nl-credits";
import { calculateSalaryBreakdown, describeIncomeTaxSample } from "./salary";

function breakdown(slug: string, gross: number, provinceCode?: string) {
  const country = getCountryBySlug(slug);
  if (!country) throw new Error(`Missing country ${slug}`);
  return calculateSalaryBreakdown(country, gross, { provinceCode });
}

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

  it("charges National Insurance of 8% between PT and UEL", () => {
    const result = calculateSalaryBreakdown(uk, 50000);
    expect(result.socialSecurity).toBeCloseTo((50000 - 12570) * 0.08, 6);
  });
});

describe("2026 sample salary per country", () => {
  it("United States $80,000 single federal", () => {
    const us = getCountryBySlug("us")!;
    expect(us.personalAllowance).toBe(16100);
    expect(us.socialSecurityBrackets[0]?.max).toBe(184500);
    expect(us.taxYear).toBe("2026");

    const result = breakdown("us", 80000);
    expect(result.allowance).toBe(16100);
    expect(result.taxable).toBe(63900);
    expect(result.incomeTax).toBeCloseTo(8770, 6);
    expect(result.socialSecurity).toBeCloseTo(80000 * 0.0765, 6);
    expect(result.net).toBeCloseTo(65110, 6);
  });

  it("Canada federal + Ontario $80,000", () => {
    const result = breakdown("canada", 80000, "ON");
    const ei = 68900 * 0.0163;
    const cpp = (74600 - 3500) * 0.0595;
    const cpp2 = (80000 - 74600) * 0.04;
    const ss = ei + cpp + cpp2;
    expect(result.socialSecurity).toBeCloseTo(ss, 6);

    const taxBase = 80000 - ss;
    expect(result.federalTax).toBeCloseTo((taxBase - 16452) * 0.14, 6);
    const onTaxable = taxBase - 12989;
    const onTax = 53891 * 0.0505 + (onTaxable - 53891) * 0.0915;
    expect(result.provincialTax).toBeCloseTo(onTax, 6);
    expect(result.provinceName).toBe("Ontario");
  });

  it("Canada Quebec $80,000 uses Revenu Québec 2026 rates and BPA", () => {
    const qc = getProvinceByCode("QC")!;
    expect(qc.personalAllowance).toBe(18952);
    expect(qc.taxBrackets.map((b) => b.rate)).toEqual([0.14, 0.19, 0.24, 0.2575]);

    const result = breakdown("canada", 80000, "QC");
    const ss = result.socialSecurity;
    const taxBase = 80000 - ss;
    const qcTaxable = taxBase - 18952;
    const qcTax = 54345 * 0.14 + (qcTaxable - 54345) * 0.19;
    expect(result.provincialTax).toBeCloseTo(qcTax, 6);
  });

  it("Australia $80,000 uses the 15% 2026-27 first taxable band", () => {
    const au = getCountryBySlug("australia")!;
    expect(au.taxYear).toBe("2026-27");
    const firstTaxable = au.taxBrackets.find((bracket) => bracket.rate > 0);
    expect(firstTaxable?.rate).toBe(0.15);
    expect(firstTaxable?.min).toBe(18200);

    const result = breakdown("australia", 80000);
    expect(result.incomeTax).toBeCloseTo(26800 * 0.15 + 35000 * 0.3, 6);
    expect(result.socialSecurity).toBeCloseTo(1600, 6);
    expect(result.net).toBeCloseTo(63880, 6);
  });

  it("Germany €50,000 uses 21.75% employee social insurance", () => {
    const de = getCountryBySlug("germany")!;
    expect(de.socialSecurityBrackets[0]?.rate).toBe(0.2175);
    expect(de.socialSecurityBrackets[0]?.max).toBe(69750);
    expect(de.socialSecurityBrackets[1]?.rate).toBe(0.106);
    expect(de.socialSecurityBrackets[1]?.max).toBe(101400);

    const result = breakdown("germany", 50000);
    expect(result.socialSecurity).toBeCloseTo(50000 * 0.2175, 6);
    const expected = germanyAnnualTax(50000, result.socialSecurity, "I");
    expect(result.incomeTax).toBe(expected.est + expected.soli);
    expect(result.taxable).toBe(expected.zve);
  });

  it("Germany church tax is 9% of Lohnsteuer when selected", () => {
    const de = getCountryBySlug("germany")!;
    const base = calculateSalaryBreakdown(de, 50000);
    const withChurch = calculateSalaryBreakdown(de, 50000, {
      germanyChurchTaxRate: 0.09,
    });
    const est = base.federalTax ?? base.incomeTax - (base.soli ?? 0);
    expect(withChurch.churchTax).toBeCloseTo(est * 0.09, 6);
    expect(withChurch.net).toBeCloseTo(base.net - est * 0.09, 6);
    expect(base.churchTax).toBeUndefined();
  });

  it("Germany childless PV surcharge is 0.6% and can be switched off", () => {
    const de = getCountryBySlug("germany")!;
    const childless = calculateSalaryBreakdown(de, 50000, {
      germanyChildless: true,
    });
    const withChild = calculateSalaryBreakdown(de, 50000, {
      germanyChildless: false,
    });
    expect(childless.socialSecurity).toBeCloseTo(50000 * 0.2175, 6);
    expect(withChild.socialSecurity).toBeCloseTo(50000 * 0.2115, 6);
  });

  it("France €50,000 uses URSSAF 2026 cotisations and the barème on net imposable", () => {
    const result = breakdown("france", 50000);
    const social = franceEmployeeSocial(50000);
    expect(result.socialSecurity).toBeCloseTo(social.total, 6);
    const frais = franceFraisProfessionnels(50000 - social.deductible);
    expect(result.allowance).toBeCloseTo(frais, 6);
    const taxable = 50000 - social.deductible - frais;
    expect(result.taxable).toBeCloseTo(taxable, 6);
    expect(result.incomeTax).toBeCloseTo(
      (29579 - 11600) * 0.11 + (taxable - 29579) * 0.3,
      6
    );
  });

  it("Ireland €50,000 uses credits and the 2026 PRSI blend", () => {
    const ie = getCountryBySlug("ireland")!;
    expect(ie.taxCredit).toBe(4000);
    expect(ie.personalAllowance).toBe(0);
    expect(ie.socialSecurityBrackets[2]?.rate).toBe(0.062375);

    const result = breakdown("ireland", 50000);
    expect(result.incomeTax).toBeCloseTo(44000 * 0.2 + 6000 * 0.4 - 4000, 6);
    const ss =
      12012 * 0.005 +
      (18304 - 12012) * 0.02 +
      (28700 - 18304) * 0.062375 +
      (50000 - 28700) * 0.072375;
    expect(result.socialSecurity).toBeCloseTo(ss, 6);
  });

  it("Netherlands €50,000 uses Box 1 2026 rates minus heffingskortingen", () => {
    const result = breakdown("netherlands", 50000);
    const box1 = 38883 * 0.3575 + 11117 * 0.3756;
    expect(result.incomeTax).toBeCloseTo(netherlandsBox1Tax(box1, 50000), 6);
    expect(result.socialSecurity).toBe(0);
  });

  it("Spain €50,000 uses the 2026 combined withholding scale and 6.5% SS", () => {
    const es = getCountryBySlug("spain")!;
    expect(es.personalAllowance).toBe(5550);
    expect(es.socialSecurityBrackets[0]?.max).toBe(61214.4);
    expect(es.socialSecurityBrackets[0]?.rate).toBe(0.065);

    const result = breakdown("spain", 50000);
    const taxable = 50000 - 5550;
    const tax =
      12450 * 0.19 +
      7750 * 0.24 +
      15000 * 0.3 +
      (taxable - 35200) * 0.37;
    expect(result.incomeTax).toBeCloseTo(tax, 6);
    expect(result.socialSecurity).toBeCloseTo(3250, 6);
  });

  it("Italy €50,000 uses 23/33 IRPEF after INPS and detrazione lavoro dipendente", () => {
    const result = breakdown("italy", 50000);
    const inps = 50000 * 0.0919;
    expect(result.socialSecurity).toBeCloseTo(inps, 6);
    const taxBase = 50000 - inps;
    const raw = 28000 * 0.23 + (taxBase - 28000) * 0.33;
    expect(result.incomeTax).toBeCloseTo(italyIrpefAfterCredits(raw, taxBase), 6);
  });

  it("India ₹20 lakh applies the 4% cess after the new-regime slabs", () => {
    const inCountry = getCountryBySlug("india")!;
    expect(inCountry.taxOnTaxRate).toBe(0.04);
    expect(inCountry.rebate?.taxableIncomeLimit).toBe(1200000);

    const result = breakdown("india", 2000000);
    const taxBeforeCess =
      400000 * 0.05 + 400000 * 0.1 + 400000 * 0.15 + 325000 * 0.2;
    expect(result.incomeTax).toBeCloseTo(taxBeforeCess * 1.04, 6);
    expect(result.socialSecurity).toBeCloseTo(180000 * 0.12, 6);
  });

  it("India ₹12 lakh is zeroed by the rebate so cess is also zero", () => {
    const result = breakdown("india", 1200000);
    expect(result.incomeTax).toBe(0);
  });

  it("Singapore $80,000 deducts CPF from chargeable income", () => {
    const result = breakdown("singapore", 80000);
    expect(result.socialSecurity).toBe(16000);
    expect(result.taxable).toBe(64000);
    expect(result.incomeTax).toBeCloseTo(10000 * 0.02 + 10000 * 0.035 + 24000 * 0.07, 6);
  });

  it("Brazil R$60,000 is zeroed by the Lei 15.270 annual reduction", () => {
    const br = getCountryBySlug("brazil")!;
    expect(br.taxReduction?.zeroUntil).toBe(60000);
    expect(br.allowanceRule).toEqual({
      type: "percentage",
      rate: 0.2,
      cap: 17640,
      min: 0,
    });

    const result = breakdown("brazil", 60000);
    expect(result.incomeTax).toBe(0);
    expect(result.allowance).toBe(12000);
  });

  it("Brazil R$80,000 applies the fading Lei 15.270 reduction", () => {
    const result = breakdown("brazil", 80000);
    const taxable = 80000 - 16000;
    const taxBefore =
      (33919.8 - 29145.6) * 0.075 +
      (45012.6 - 33919.8) * 0.15 +
      (55976.16 - 45012.6) * 0.225 +
      (taxable - 55976.16) * 0.275;
    const reduction = 8429.73 - 0.095575 * 80000;
    expect(result.incomeTax).toBeCloseTo(taxBefore - reduction, 6);
  });

  it("Mexico MXN 400,000 uses the Anexo 8 annual tarifa", () => {
    const mx = getCountryBySlug("mexico")!;
    expect(mx.taxBrackets[0]?.max).toBe(10135.11);
    expect(mx.taxBrackets[1]?.max).toBe(86022.11);
    expect(mx.taxBrackets[7]?.max).toBe(1276925.98);

    const result = breakdown("mexico", 400000);
    const tax =
      10135.11 * 0.0192 +
      (86022.11 - 10135.11) * 0.064 +
      (151176.19 - 86022.11) * 0.1088 +
      (175735.66 - 151176.19) * 0.16 +
      (210403.69 - 175735.66) * 0.1792 +
      (400000 - 210403.69) * 0.2136;
    expect(result.incomeTax).toBeCloseTo(tax, 6);
    expect(result.socialSecurity).toBeCloseTo(mexicoImssWorker(400000), 6);
  });

  it("Japan ¥5,000,000 uses the 令和8年分 deduction tables and reconstruction tax", () => {
    const jp = getCountryBySlug("japan")!;
    expect(jp.taxOnTaxRate).toBe(0.021);

    const result = breakdown("japan", 5000000);
    const ss = 5000000 * 0.1469;
    expect(result.socialSecurity).toBeCloseTo(ss, 6);
    const computed = japanEmploymentTax(5000000, ss, true);
    expect(result.incomeTax).toBeCloseTo(computed.nationalTax, 6);
    expect(result.inhabitantTax).toBeCloseTo(computed.inhabitantTax, 6);
    expect(result.allowance).toBeCloseTo(computed.kyuyoKojo + computed.kisoKojo, 6);
  });

  it("Poland PLN 80,000 deducts ZUS and KUP from the PIT base", () => {
    const pl = getCountryBySlug("poland")!;
    expect(pl.personalAllowance).toBe(3000);
    expect(pl.taxCredit).toBe(3600);
    expect(pl.deductSocialSecurityFromTaxBase).toBe(true);

    const result = breakdown("poland", 80000);
    const zus = 80000 * 0.1371;
    expect(result.socialSecurity).toBeCloseTo(zus, 6);
    expect(result.healthContribution).toBeCloseTo((80000 - zus) * 0.09, 6);
    expect(result.incomeTax).toBeCloseTo((80000 - zus - 3000) * 0.12 - 3600, 6);
  });

  it("Switzerland CHF 80,000 charges AHV 5.3% plus ALV 1.1%", () => {
    const ch = getCountryBySlug("switzerland")!;
    expect(ch.socialSecurityBrackets[0]?.rate).toBe(0.064);
    expect(ch.socialSecurityBrackets[1]?.rate).toBe(0.053);

    const result = breakdown("switzerland", 80000);
    expect(result.socialSecurity).toBeCloseTo(80000 * 0.064, 6);
    expect(result.incomeTax).toBeCloseTo(
      15000 * 0.02 + 20000 * 0.03 + 30000 * 0.05,
      6
    );
  });

  it("Switzerland AHV continues above the ALV ceiling", () => {
    const result = breakdown("switzerland", 200000);
    expect(result.socialSecurity).toBeCloseTo(
      148200 * 0.064 + (200000 - 148200) * 0.053,
      6
    );
  });
});
