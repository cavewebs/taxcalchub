import { calculateSocialSecurity } from "@/lib/calculators";

/** Official 2026 monthly INSS table (Portaria MPS/MF 13/2026), same as countries.ts × 12. */
const INSS_MONTHLY = [
  { min: 0, max: 1621, rate: 0.075 },
  { min: 1621, max: 2902.84, rate: 0.09 },
  { min: 2902.84, max: 4354.27, rate: 0.12 },
  { min: 4354.27, max: 8475.55, rate: 0.14 },
];

const IRRF_SIMPLIFIED = 607.2;
const DEPENDENT_DEDUCTION = 189.59;

export interface BrazilCltInput {
  monthlyGross: number;
  dependents: number;
}

export interface BrazilCltResult {
  monthlyGross: number;
  dependents: number;
  inss: number;
  deductionUsed: "simplified" | "legal";
  deductionAmount: number;
  taxableBase: number;
  irrFBeforeReduction: number;
  reduction: number;
  irrF: number;
  monthlyNet: number;
  annualGross: number;
  annualInss: number;
  annualIrrF: number;
  annualNet: number;
}

function irrFFromTable(base: number): number {
  if (base <= 2428.8) return 0;
  if (base <= 2826.65) return base * 0.075 - 182.16;
  if (base <= 3751.05) return base * 0.15 - 394.16;
  if (base <= 4664.68) return base * 0.225 - 675.49;
  return base * 0.275 - 908.73;
}

function monthlyReduction(gross: number, tax: number): number {
  if (gross <= 5000) return tax;
  if (gross <= 7350) return Math.max(0, 978.62 - 0.133145 * gross);
  return 0;
}

function centavos(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateBrazilClt(input: BrazilCltInput): BrazilCltResult {
  const monthlyGross = centavos(Math.max(0, input.monthlyGross));
  const dependents = Math.max(0, Math.floor(input.dependents));
  const inss = centavos(calculateSocialSecurity(monthlyGross, INSS_MONTHLY));
  const legal = inss + dependents * DEPENDENT_DEDUCTION;
  const useSimplified = IRRF_SIMPLIFIED >= legal;
  const deductionAmount = centavos(useSimplified ? IRRF_SIMPLIFIED : legal);
  const taxableBase = centavos(Math.max(0, monthlyGross - deductionAmount));
  const irrFBeforeReduction = centavos(Math.max(0, irrFFromTable(taxableBase)));
  const reduction = centavos(
    Math.min(irrFBeforeReduction, monthlyReduction(monthlyGross, irrFBeforeReduction))
  );
  const irrF = centavos(Math.max(0, irrFBeforeReduction - reduction));
  const monthlyNet = centavos(monthlyGross - inss - irrF);

  return {
    monthlyGross,
    dependents,
    inss,
    deductionUsed: useSimplified ? "simplified" : "legal",
    deductionAmount,
    taxableBase,
    irrFBeforeReduction,
    reduction,
    irrF,
    monthlyNet,
    annualGross: monthlyGross * 12,
    annualInss: inss * 12,
    annualIrrF: irrF * 12,
    annualNet: monthlyNet * 12,
  };
}

export const BRAZIL_CLT_CONSTANTS = {
  INSS_MONTHLY,
  IRRF_SIMPLIFIED,
  DEPENDENT_DEDUCTION,
};
