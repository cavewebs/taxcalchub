import type { Country, TaxBracket } from "@/data/countries";
import { getProvinceByCode, type CanadaProvince } from "@/data/canada-provinces";
import { getStateTaxBySlug, type UsStateTax } from "@/data/us-state-tax";
import {
  calculateCombinedCanadaTax,
  calculateSocialSecurity,
  calculateTaxFromBrackets,
} from "@/lib/calculators";

export interface SalaryOptions {
  provinceCode?: string;
  stateCode?: string;
}

export interface SalaryBreakdown {
  gross: number;
  allowance: number;
  taxable: number;
  incomeTax: number;
  socialSecurity: number;
  healthContribution: number;
  healthLabel?: string;
  net: number;
  effectiveRate: number;
  marginalRate: number;
  federalTax?: number;
  provincialTax?: number;
  provinceName?: string;
  stateTax?: number;
  stateName?: string;
  stateTaxable?: number;
  taxBracketLabel?: string; // e.g. "40% tax band", "Basic (20%)"
}

function withInfiniteMax(brackets: TaxBracket[]) {
  return brackets.map((bracket) => ({
    min: bracket.min,
    max: bracket.max ?? Infinity,
    rate: bracket.rate,
  }));
}

/**
 * Determines the primary tax bracket label for a given gross income and country.
 * Returns a human-readable label like "Basic (20%)", "Higher (40%)", "Additional (45%)",
 * or the marginal rate percentage.
 */
function taxBracketLabel(country: Country, gross: number): string | undefined {
  const allowance = allowanceFor(country, gross);
  const taxBase = Math.max(0, gross - (country.deductSocialSecurityFromTaxBase ? 0 : 0));
  const taxable = Math.max(0, taxBase - allowance);
  const brackets = country.taxBrackets.map((bracket) => ({
    min: bracket.min,
    max: bracket.max ?? Infinity,
    rate: bracket.rate,
  }));

  // Find the bracket where taxable income falls
  let marginalRate = 0;
  let bracketLabel = undefined;

  for (const bracket of brackets) {
    if (taxable <= bracket.min) break;
    marginalRate = bracket.rate;
    // Determine label based on country-specific bracket names
    if (country.slug === "uk") {
      if (taxable <= 50270) {
        bracketLabel = "Basic (20%)";
      } else if (taxable <= 125140) {
        bracketLabel = "Higher (40%)";
      } else {
        bracketLabel = "Additional (45%)";
      }
    } else if (country.slug === "us") {
      // Federal brackets for single filer 2025
      if (taxable <= 11925) {
        bracketLabel = "10%";
      } else if (taxable <= 48475) {
        bracketLabel = "12%";
      } else if (taxable <= 103350) {
        bracketLabel = "22%";
      } else if (taxable <= 197300) {
        bracketLabel = "24%";
      } else if (taxable <= 250525) {
        bracketLabel = "32%";
      } else if (taxable <= 626350) {
        bracketLabel = "35%";
      } else {
        bracketLabel = "37%";
      }
    } else if (country.slug === "france") {
      if (taxable <= 11497) {
        bracketLabel = "0%";
      } else if (taxable <= 29315) {
        bracketLabel = "11%";
      } else if (taxable <= 83823) {
        bracketLabel = "30%";
      } else if (taxable <= 180294) {
        bracketLabel = "41%";
      } else {
        bracketLabel = "45%";
      }
    }

    // Once we've set a label, continue to find the highest applicable bracket
    // but we'll use the last one set (highest bracket)
  }

  // If no specific country label, use the marginal rate
  if (!bracketLabel) {
    return `${Math.round(marginalRate * 100)}%`;
  }

  return bracketLabel;
}

/**
 * Personal allowance for a given gross salary. Most countries use a flat
 * amount; the UK tapers it above £100,000, France uses a capped percentage,
 * and Japan adds a salary-income deduction.
 */
function allowanceFor(country: Country, gross: number): number {
  let allowance = country.personalAllowance;

  if (country.allowanceRule?.type === "taper") {
    const { threshold, rate } = country.allowanceRule;
    if (gross > threshold) {
      allowance = Math.max(0, allowance - (gross - threshold) * rate);
    }
  }

  if (country.allowanceRule?.type === "percentage") {
    const { rate, cap, min } = country.allowanceRule;
    allowance = Math.min(Math.max(gross * rate, min), cap);
  }

  if (country.salaryDeduction) {
    const { rate, cap, min } = country.salaryDeduction;
    allowance += Math.min(Math.max(gross * rate, min), cap);
  }

  return Math.max(0, allowance);
}

function socialSecurityFor(country: Country, gross: number): number {
  return calculateSocialSecurity(
    gross,
    withInfiniteMax(country.socialSecurityBrackets)
  );
}

function healthFor(country: Country, gross: number, socialSecurity: number): number {
  const health = country.healthContribution;
  if (!health) return 0;
  const base = Math.max(0, gross - socialSecurity);
  const capped = health.cap ? Math.min(base, health.cap) : base;
  return capped * health.rate;
}

function applyCredits(
  country: Country,
  tax: number,
  gross: number,
  taxable: number
): number {
  let result = tax;

  if (country.taxCredit) {
    result = Math.max(0, result - country.taxCredit);
  }

  if (country.lowIncomeCredit && gross <= country.lowIncomeCredit.maxIncome) {
    result = Math.max(0, result - country.lowIncomeCredit.amount);
  }

  if (
    country.rebate &&
    taxable <= country.rebate.taxableIncomeLimit
  ) {
    result = Math.max(0, result - Math.min(result, country.rebate.maxRebate));
  }

  return result;
}

function stateTaxFor(gross: number, state?: UsStateTax): number {
  if (!state || !state.taxesWages) return 0;
  const tax = calculateTaxFromBrackets(
    gross,
    withInfiniteMax(state.brackets),
    state.deduction
  );
  return Math.max(0, tax - state.credit);
}

interface TaxResult {
  total: number;
  federal?: number;
  provincial?: number;
  provinceName?: string;
  state?: number;
  stateName?: string;
}

function taxFor(
  country: Country,
  gross: number,
  socialSecurity: number,
  province: CanadaProvince | undefined,
  state: UsStateTax | undefined,
  includeCredits = true
): TaxResult {
  const allowance = allowanceFor(country, gross);
  const taxBase = Math.max(
    0,
    gross - (country.deductSocialSecurityFromTaxBase ? socialSecurity : 0)
  );
  const taxable = Math.max(0, taxBase - allowance);
  const brackets = withInfiniteMax(country.taxBrackets);
  const credit = (value: number) =>
    includeCredits ? applyCredits(country, value, gross, taxable) : value;

  if (province) {
    const combined = calculateCombinedCanadaTax(
      taxBase,
      brackets,
      allowance,
      withInfiniteMax(province.taxBrackets),
      province.personalAllowance
    );
    const federal = credit(combined.federalTax);
    return {
      total: federal + combined.provincialTax,
      federal,
      provincial: combined.provincialTax,
      provinceName: province.name,
    };
  }

  const federal = credit(
    calculateTaxFromBrackets(taxBase, brackets, allowance)
  );

  if (country.slug === "us" && state) {
    const stateTax = stateTaxFor(gross, state);
    return {
      total: federal + stateTax,
      federal,
      state: stateTax,
      stateName: state.name,
    };
  }

  return { total: federal, federal };
}

/**
 * One salary model for both salary calculators, so the take-home page and the
 * after-tax page can never drift apart.
 */
export function calculateSalaryBreakdown(
  country: Country,
  gross: number,
  options: SalaryOptions = {}
): SalaryBreakdown {
  const province =
    country.slug === "canada"
      ? getProvinceByCode(options.provinceCode ?? "ON")
      : undefined;
  const state =
    country.slug === "us" && options.stateCode
      ? getStateTaxBySlug(options.stateCode)
      : undefined;

  const socialSecurity = socialSecurityFor(country, gross);
  const healthContribution = healthFor(country, gross, socialSecurity);
  const tax = taxFor(country, gross, socialSecurity, province, state);

  const allowance = Math.min(allowanceFor(country, gross), gross);
  const taxBase = Math.max(
    0,
    gross - (country.deductSocialSecurityFromTaxBase ? socialSecurity : 0)
  );
  const taxable = Math.max(0, taxBase - allowance);

  // A numeric derivative catches the allowance taper and top brackets without
  // a second set of marginal-rate rules. Credits are excluded so a rebate cliff
  // (India 87A) does not show up as a six-figure marginal rate.
  const nextSocialSecurity = socialSecurityFor(country, gross + 1);
  const nextTax = taxFor(
    country,
    gross + 1,
    nextSocialSecurity,
    province,
    state,
    false
  ).total;
  const marginalTax = taxFor(
    country,
    gross,
    socialSecurity,
    province,
    state,
    false
  ).total;

  const net = gross - tax.total - socialSecurity - healthContribution;

  const bracketLabel = taxBracketLabel(country, gross);

  return {
    gross,
    allowance,
    taxable,
    incomeTax: tax.total,
    socialSecurity,
    healthContribution,
    healthLabel: country.healthContribution?.label,
    net,
    effectiveRate:
      gross > 0
        ? ((tax.total + socialSecurity + healthContribution) / gross) * 100
        : 0,
    marginalRate: gross >= 0 ? Math.max(0, (nextTax - marginalTax) * 100) : 0,
    federalTax: tax.federal,
    provincialTax: tax.provincial,
    provinceName: tax.provinceName,
    stateTax: tax.state,
    stateName: tax.stateName,
    stateTaxable:
      state && state.taxesWages
        ? Math.max(0, gross - state.deduction)
        : undefined,
    taxBracketLabel: bracketLabel,
  };
}
