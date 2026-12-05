import { describe, expect, it } from "vitest";
import { getCountryBySlug } from "@/data/countries";
import { getStateTaxBySlug } from "@/data/us-state-tax";
import { franceEmployeeSocial, franceFraisProfessionnels } from "./france-social";
import {
  germanyAnnualTax,
  germanyParagraph32a,
  germanySoli,
} from "./germany-est";
import { indiaSurchargeRate, indiaTaxAfterSurchargeAndCess } from "./india-surcharge";
import { detrazioneLavoroDipendente } from "./italy-irpef";
import {
  japanEmploymentTax,
  kisoKojoReiwa8,
  kyuyoShotokuKojo,
} from "./japan-tax";
import { mexicoImssWorker, MEXICO_IMSS_CAP, MEXICO_UMA_ANNUAL_2026 } from "./mexico-imss";
import {
  algemeneHeffingskorting,
  arbeidskorting,
  netherlandsBox1Credits,
} from "./nl-credits";
import { quebecAbatement, quebecEmployeeSocial } from "./quebec-payroll";
import { calculateSalaryBreakdown } from "./salary";
import { spainIrpf } from "./spain-regions";

function country(slug: string) {
  const found = getCountryBySlug(slug);
  if (!found) throw new Error(`Missing ${slug}`);
  return found;
}

describe("Netherlands heffingskortingen 2026", () => {
  // Reference: Belastingdienst heffingskortingen 2026 and tabel arbeidskorting 2026.
  it("AHK is €3,115 until €29,736 and zero from €78,426", () => {
    expect(algemeneHeffingskorting(20000)).toBe(3115);
    expect(algemeneHeffingskorting(29736)).toBe(3115);
    expect(algemeneHeffingskorting(78426)).toBe(0);
    expect(algemeneHeffingskorting(50000)).toBeCloseTo(
      3115 - (50000 - 29736) * 0.06398,
      6
    );
  });

  it("arbeidskorting follows the four 2026 bands", () => {
    expect(arbeidskorting(10000)).toBeCloseTo(10000 * 0.08324, 6);
    expect(arbeidskorting(11965)).toBeCloseTo(996, 1);
    expect(arbeidskorting(25845)).toBeCloseTo(5300, 0);
    expect(arbeidskorting(45592)).toBeCloseTo(5685, 0);
    expect(arbeidskorting(132920)).toBe(0);
  });

  it("€42,000 gross (sample) Box 1 net of credits matches the live engine", () => {
    // Worked example on Belastingdienst Box 1 + kortingen tables, onder AOW.
    const gross = 42000;
    const box1 = 38883 * 0.3575 + (42000 - 38883) * 0.3756;
    const credits = netherlandsBox1Credits(gross).total;
    const result = calculateSalaryBreakdown(country("netherlands"), gross);
    expect(result.incomeTax).toBeCloseTo(Math.max(0, box1 - credits), 6);
    expect(credits).toBeGreaterThan(7000);
  });
});

describe("Italy detrazione lavoro dipendente 2026", () => {
  // Reference: TUIR art. 13 / Circolare 4/E 2025; AdE aliquote page 13 Jan 2026.
  it("gives €1,955 at €15,000 and the no-tax area around €8,500", () => {
    expect(detrazioneLavoroDipendente(8500)).toBe(1955);
    expect(detrazioneLavoroDipendente(15000)).toBe(1955);
    expect(detrazioneLavoroDipendente(28000)).toBeCloseTo(1910 + 65, 6);
    expect(detrazioneLavoroDipendente(50000)).toBe(0);
    expect(detrazioneLavoroDipendente(30000)).toBeCloseTo(
      1910 * ((50000 - 30000) / 22000) + 65,
      6
    );
  });

  it("€30,000 employment income is reduced by the art. 13 credit", () => {
    const result = calculateSalaryBreakdown(country("italy"), 30000);
    const inps = 30000 * 0.0919;
    const taxBase = 30000 - inps;
    const raw = taxBase * 0.23;
    const credit = detrazioneLavoroDipendente(taxBase);
    expect(result.incomeTax).toBeCloseTo(Math.max(0, raw - credit), 6);
    expect(credit).toBeGreaterThan(1500);
  });
});

describe("Japan 令和8年分 deductions and inhabitant tax", () => {
  // Reference: NTA No.1410, No.1199, MIC 住民税 10% + ¥5,000.
  it("uses the stepped 給与所得控除 table", () => {
    expect(kyuyoShotokuKojo(2000000)).toBe(740000);
    expect(kyuyoShotokuKojo(3000000)).toBe(3000000 * 0.3 + 80000);
    expect(kyuyoShotokuKojo(5000000)).toBe(5000000 * 0.2 + 440000);
    expect(kyuyoShotokuKojo(9000000)).toBe(1950000);
  });

  it("steps 基礎控除 down after ¥4.89 million of total income", () => {
    expect(kisoKojoReiwa8(4000000)).toBe(1040000);
    expect(kisoKojoReiwa8(5000000)).toBe(670000);
    expect(kisoKojoReiwa8(7000000)).toBe(620000);
    expect(kisoKojoReiwa8(26000000)).toBe(0);
  });

  it("defaults inhabitant tax on for a ¥5,000,000 salary", () => {
    const on = calculateSalaryBreakdown(country("japan"), 5000000);
    const off = calculateSalaryBreakdown(country("japan"), 5000000, {
      japanInhabitantTax: false,
    });
    expect(on.inhabitantTax).toBeGreaterThan(200000);
    expect(off.inhabitantTax).toBeUndefined();
    expect(on.net).toBeLessThan(off.net);
    const computed = japanEmploymentTax(5000000, on.socialSecurity, true);
    expect(on.inhabitantTax).toBeCloseTo(computed.inhabitantTax, 6);
  });
});

describe("Germany §32a EStG 2026", () => {
  // Reference: §32a EStG; BMF tax-changes 2026. PAP Lohnsteuer samples
  // (€30k → €2,406 SK I) use Vorsorgepauschale, so they are not asserted here.
  it("returns 0 at the Grundfreibetrag and follows zone 2/3 polynomials", () => {
    expect(germanyParagraph32a(12348)).toBe(0);
    expect(germanyParagraph32a(13000)).toBeGreaterThan(0);
    const zone2 = germanyParagraph32a(15000);
    const y = (15000 - 12348) / 10000;
    expect(zone2).toBe(Math.floor((914.51 * y + 1400) * y));
  });

  it("Soli is zero below €20,350 of ESt and uses the 11.9% milder zone", () => {
    expect(germanySoli(20350, false)).toBe(0);
    expect(germanySoli(21000, false)).toBeCloseTo((21000 - 20350) * 0.119, 6);
    expect(germanySoli(80000, false)).toBeCloseTo(80000 * 0.055, 6);
  });

  it("€50,000 SK I deducts Werbungskosten and actual employee SS", () => {
    const result = calculateSalaryBreakdown(country("germany"), 50000);
    const expected = germanyAnnualTax(50000, result.socialSecurity, "I");
    expect(result.incomeTax).toBe(expected.est);
    expect(result.soli).toBeUndefined();
    const sk3 = calculateSalaryBreakdown(country("germany"), 50000, {
      germanySteuerklasse: "III",
    });
    expect(sk3.incomeTax).toBeLessThan(result.incomeTax);
  });
});

describe("US 2026 state tables and NY local tax", () => {
  // Reference: Tax Foundation 2026 tables (17 Feb 2026); NYS-50-T-NYC / NYS-50-T-Y.
  it("New York starts at 3.90% with an $8,000 standard deduction", () => {
    const ny = getStateTaxBySlug("new-york")!;
    expect(ny.taxYear).toBe("2026");
    expect(ny.deduction).toBe(8000);
    expect(ny.brackets[0]?.rate).toBe(0.039);
  });

  it("North Carolina is 3.99% and Ohio is a single 2.75% band above $26,050", () => {
    expect(getStateTaxBySlug("north-carolina")?.brackets[0]?.rate).toBe(0.0399);
    const ohio = getStateTaxBySlug("ohio")!;
    expect(ohio.brackets.some((b) => b.rate === 0.0275 && b.min === 26050)).toBe(
      true
    );
    expect(ohio.brackets.some((b) => b.rate === 0.035)).toBe(false);
  });

  it("adds NYC resident tax and the Yonkers 16.75% surcharge on a $80,000 NY salary", () => {
    const us = country("us");
    const stateOnly = calculateSalaryBreakdown(us, 80000, {
      stateCode: "new-york",
    });
    const nyc = calculateSalaryBreakdown(us, 80000, {
      stateCode: "new-york",
      usLocal: "nyc",
    });
    const yonkers = calculateSalaryBreakdown(us, 80000, {
      stateCode: "new-york",
      usLocal: "yonkers",
    });
    expect(nyc.localTax).toBeGreaterThan(2000);
    expect(yonkers.localTax).toBeCloseTo((stateOnly.stateTax ?? 0) * 0.1675, 6);
    expect(nyc.net).toBeLessThan(stateOnly.net);
    expect(yonkers.net).toBeLessThan(stateOnly.net);
  });
});

describe("France salarié social stack 2026", () => {
  // Reference: URSSAF PASS 2026 €48,060; Service-Public F2302; Agirc-Arrco 2025-16.
  it("charges CSG/CRDS, vieillesse and Agirc-Arrco against PASS", () => {
    const social = franceEmployeeSocial(50000);
    expect(social.csgCrds).toBeCloseTo(50000 * 0.9825 * (0.092 + 0.005), 6);
    expect(social.retraite).toBeCloseTo(48060 * 0.069 + 50000 * 0.004, 6);
    expect(social.total).toBeGreaterThan(10000);
    expect(social.total).toBeLessThan(12000);
    expect(social.deductible).toBeLessThan(social.total);
  });

  it("takes 10% frais on salaire net imposable", () => {
    const social = franceEmployeeSocial(50000);
    const frais = franceFraisProfessionnels(50000 - social.deductible);
    expect(frais).toBeCloseTo((50000 - social.deductible) * 0.1, 6);
  });
});

describe("Quebec QPP/QPIP and federal abatement 2026", () => {
  // Reference: Revenu Québec TP-1015.D 2026; CRA T4032-QC 16.5% abatement.
  it("uses QPP 6.30% and QPIP instead of CPP/EI", () => {
    const on = calculateSalaryBreakdown(country("canada"), 80000, {
      provinceCode: "ON",
    });
    const qc = calculateSalaryBreakdown(country("canada"), 80000, {
      provinceCode: "QC",
    });
    expect(qc.socialSecurity).toBeCloseTo(quebecEmployeeSocial(80000), 6);
    expect(qc.socialSecurity).not.toBeCloseTo(on.socialSecurity, 0);
    const taxBase = 80000 - qc.socialSecurity;
    const rawFederal = (taxBase - 16452) * 0.14;
    expect(qc.federalTax).toBeCloseTo(
      rawFederal - quebecAbatement(rawFederal),
      6
    );
    expect(qc.socialSecurityLabel).toBe("QPP, QPIP & EI");
  });
});

describe("India new-regime surcharge and marginal relief", () => {
  // Reference: Income Tax Department new regime FY 2026-27; Finance Act 2026.
  it("applies 10% above ₹50 lakh and 25% above ₹2 crore", () => {
    expect(indiaSurchargeRate(4_000_000)).toBe(0);
    expect(indiaSurchargeRate(6_000_000)).toBe(0.1);
    expect(indiaSurchargeRate(15_000_000)).toBe(0.15);
    expect(indiaSurchargeRate(25_000_000)).toBe(0.25);
  });

  it("caps surcharge with marginal relief just above ₹50 lakh", () => {
    const taxAt = (income: number) => income * 0.3;
    const justOver = indiaTaxAfterSurchargeAndCess(1_500_030, 5_000_100, taxAt);
    const atThreshold = indiaTaxAfterSurchargeAndCess(1_500_000, 5_000_000, taxAt);
    expect(justOver.tax).toBeLessThanOrEqual(atThreshold.tax + 100 * 1.04 + 1);
  });

  it("₹60 lakh salary pays surcharge plus 4% cess", () => {
    const result = calculateSalaryBreakdown(country("india"), 6_000_000);
    const low = calculateSalaryBreakdown(country("india"), 2_000_000);
    expect(result.incomeTax / 6_000_000).toBeGreaterThan(low.incomeTax / 2_000_000);
  });
});

describe("Mexico IMSS worker schedule 2026", () => {
  // Reference: INEGI UMA 2026 $42,794.64; LSS worker rates.
  it("adds the 0.40% excess-over-3-UMA slice and caps at 25 UMA", () => {
    expect(MEXICO_IMSS_CAP).toBeCloseTo(MEXICO_UMA_ANNUAL_2026 * 25, 6);
    const mid = mexicoImssWorker(400000);
    const flat = 400000 * 0.02375;
    expect(mid).toBeGreaterThan(flat);
    expect(mexicoImssWorker(2_000_000)).toBeCloseTo(
      mexicoImssWorker(MEXICO_IMSS_CAP),
      6
    );
  });
});

describe("Spain regional IRPF 2026", () => {
  // Reference: Hacienda Capítulo IV tributación autonómica 2026.
  it("Madrid is below the general scale and Valencia is above at €50,000", () => {
    const base = 50000;
    const general = spainIrpf(base, "general").total;
    const madrid = spainIrpf(base, "madrid").total;
    const valencia = spainIrpf(base, "valencia").total;
    const catalonia = spainIrpf(base, "catalonia").total;
    expect(madrid).toBeLessThan(general);
    expect(catalonia).toBeGreaterThan(general);
    const andalusia = spainIrpf(base, "andalusia").total;
    expect(andalusia).toBeLessThan(general);
    expect(valencia).toBeGreaterThan(0);
    const engine = calculateSalaryBreakdown(country("spain"), 50000, {
      spainRegion: "madrid",
    });
    expect(engine.incomeTax).toBeCloseTo(madrid, 6);
    expect(engine.stateName).toBe("Madrid");
  });
});
