import {
  calculateTaxFromBrackets,
  type TaxBracket,
} from "@/lib/calculators";

/**
 * Japan 令和8年分 (calendar 2026) employment-income tax.
 *
 * Sources (令和8年分, returns filed in 2027):
 * - NTA No.1410 給与所得控除:
 *   https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm
 *   ≤ ¥2,200,000: ¥740,000; ¥2,200,000–¥3,600,000: 30% + ¥80,000;
 *   ¥3,600,000–¥6,600,000: 20% + ¥440,000; ¥6,600,000–¥8,500,000: 10% + ¥1,100,000;
 *   above ¥8,500,000: cap ¥1,950,000. Effective 令和8年分 / 令和9年分.
 * - NTA No.1199 基礎控除 令和8年分:
 *   https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm
 *   ≤ ¥4.89m → ¥1,040,000; ¥4.89m–¥6.55m → ¥670,000;
 *   ¥6.55m–¥23.50m → ¥620,000; then ¥480,000 / ¥320,000 / ¥160,000 / ¥0.
 * - NTA No.2260 income tax rates + 復興特別所得税 2.1%.
 * - MIC / local tax: 市町村民税所得割 6% + 道府県民税所得割 4% = 10% on taxable income
 *   after 住民税基礎控除 ¥430,000; 均等割 ¥4,000 + 森林環境税 ¥1,000 = ¥5,000.
 *   Inhabitant tax on 令和8年所得 is levied as 令和9年度住民税 (prior-year income).
 *   調整控除: 5% of the ¥50,000 human-deduction gap when total income ≤ ¥25m.
 */

export const JAPAN_KYUYO_MIN = 740000;
export const JAPAN_KYUYO_CAP = 1950000;
export const JAPAN_INHABITANT_BASIC = 430000;
export const JAPAN_INHABITANT_PER_CAPITA = 5000;
export const JAPAN_INHABITANT_RATE = 0.1;
export const JAPAN_ADJUSTMENT_GAP = 50000;
export const JAPAN_RECONSTRUCTION = 0.021;

const NATIONAL_BRACKETS: TaxBracket[] = [
  { min: 0, max: 1950000, rate: 0.05 },
  { min: 1950000, max: 3300000, rate: 0.1 },
  { min: 3300000, max: 6950000, rate: 0.2 },
  { min: 6950000, max: 9000000, rate: 0.23 },
  { min: 9000000, max: 18000000, rate: 0.33 },
  { min: 18000000, max: 40000000, rate: 0.4 },
  { min: 40000000, max: Infinity, rate: 0.45 },
];

/** 給与所得控除 令和8年分 (NTA No.1410). */
export function kyuyoShotokuKojo(gross: number): number {
  if (gross <= 0) return 0;
  if (gross <= 2200000) return JAPAN_KYUYO_MIN;
  if (gross <= 3600000) return gross * 0.3 + 80000;
  if (gross <= 6600000) return gross * 0.2 + 440000;
  if (gross <= 8500000) return gross * 0.1 + 1100000;
  return JAPAN_KYUYO_CAP;
}

/**
 * NTA No.1199 基礎控除 令和8年分.
 * ≤ ¥4,890,000 → ¥1,040,000. Then ¥670,000 / ¥620,000 / ¥480,000 / ¥320,000 /
 * ¥160,000 / ¥0 as total income rises.
 */
export function kisoKojoReiwa8(totalIncome: number): number {
  if (totalIncome <= 4890000) return 1040000;
  if (totalIncome <= 6550000) return 670000;
  if (totalIncome <= 23500000) return 620000;
  if (totalIncome <= 24000000) return 480000;
  if (totalIncome <= 24500000) return 320000;
  if (totalIncome <= 25000000) return 160000;
  return 0;
}

function floorThousand(value: number): number {
  return Math.floor(Math.max(0, value) / 1000) * 1000;
}

export interface JapanTaxResult {
  kyuyoKojo: number;
  salaryIncome: number;
  totalIncome: number;
  kisoKojo: number;
  taxable: number;
  nationalTax: number;
  inhabitantTax: number;
  inhabitantIncomeTax: number;
  inhabitantPerCapita: number;
}

export function japanEmploymentTax(
  gross: number,
  socialInsurance: number,
  includeInhabitantTax: boolean
): JapanTaxResult {
  const kyuyoKojo = kyuyoShotokuKojo(gross);
  const salaryIncome = Math.max(0, gross - kyuyoKojo);
  const totalIncome = Math.max(0, salaryIncome - socialInsurance);
  const kisoKojo = kisoKojoReiwa8(totalIncome);
  const taxable = Math.max(0, totalIncome - kisoKojo);
  const nationalBase = calculateTaxFromBrackets(taxable, NATIONAL_BRACKETS, 0);
  const nationalTax = nationalBase * (1 + JAPAN_RECONSTRUCTION);

  let inhabitantIncomeTax = 0;
  let inhabitantPerCapita = 0;
  if (includeInhabitantTax && totalIncome > 0) {
    const inhabitantTaxable = floorThousand(totalIncome - JAPAN_INHABITANT_BASIC);
    inhabitantIncomeTax = inhabitantTaxable * JAPAN_INHABITANT_RATE;
    if (totalIncome <= 25000000) {
      const adjustment =
        Math.min(JAPAN_ADJUSTMENT_GAP, inhabitantTaxable) * 0.05;
      inhabitantIncomeTax = Math.max(0, inhabitantIncomeTax - adjustment);
    }
    inhabitantPerCapita = JAPAN_INHABITANT_PER_CAPITA;
  }

  return {
    kyuyoKojo,
    salaryIncome,
    totalIncome,
    kisoKojo,
    taxable,
    nationalTax,
    inhabitantTax: inhabitantIncomeTax + inhabitantPerCapita,
    inhabitantIncomeTax,
    inhabitantPerCapita,
  };
}
