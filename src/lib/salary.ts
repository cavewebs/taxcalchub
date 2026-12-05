import type { Country, TaxBracket } from "@/data/countries";
import { getProvinceByCode, type CanadaProvince } from "@/data/canada-provinces";
import {
  getStateTaxBySlug,
  NYC_RESIDENT_BRACKETS,
  YONKERS_RESIDENT_SURCHARGE,
  type UsLocalOption,
  type UsStateTax,
} from "@/data/us-state-tax";
import {
  calculateCombinedCanadaTax,
  calculateSocialSecurity,
  calculateTaxFromBrackets,
} from "@/lib/calculators";
import { franceEmployeeSocial, franceFraisProfessionnels } from "@/lib/france-social";
import {
  germanyAnnualTax,
  type GermanySteuerklasse,
} from "@/lib/germany-est";
import { indiaTaxAfterSurchargeAndCess } from "@/lib/india-surcharge";
import { italyIrpefAfterCredits } from "@/lib/italy-irpef";
import { japanEmploymentTax } from "@/lib/japan-tax";
import { mexicoImssWorker } from "@/lib/mexico-imss";
import { netherlandsBox1Tax } from "@/lib/nl-credits";
import { quebecAbatement, quebecEmployeeSocial } from "@/lib/quebec-payroll";
import {
  spainIrpf,
  spainRegionLabel,
  type SpainRegion,
} from "@/lib/spain-regions";

export interface SalaryOptions {
  provinceCode?: string;
  stateCode?: string;
  /** Germany: 0 none, 0.08 Baden-Württemberg/Bayern, 0.09 other Länder. */
  germanyChurchTaxRate?: 0 | 0.08 | 0.09;
  /** Germany: default true (0.6% PV childless surcharge). */
  germanyChildless?: boolean;
  /** Germany Lohnsteuer class. Default I. */
  germanySteuerklasse?: GermanySteuerklasse;
  /**
   * Japan inhabitant tax (住民税). Default true. Based on prior-year income;
   * this model uses the current year's salary as a proxy for 令和8年所得 /
   * 令和9年度住民税.
   */
  japanInhabitantTax?: boolean;
  /** Spain autonomous community. Default is the AEAT combined withholding scale. */
  spainRegion?: SpainRegion;
  /** New York City resident tax or Yonkers resident surcharge. */
  usLocal?: UsLocalOption;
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
  taxBracketLabel?: string;
  churchTax?: number;
  soli?: number;
  inhabitantTax?: number;
  localTax?: number;
  localTaxLabel?: string;
  socialSecurityLabel?: string;
}

function withInfiniteMax(brackets: TaxBracket[]) {
  return brackets.map((bracket) => ({
    min: bracket.min,
    max: bracket.max ?? Infinity,
    rate: bracket.rate,
  }));
}

function taxBracketLabel(country: Country, gross: number): string | undefined {
  const allowance = allowanceFor(country, gross);
  const taxable = Math.max(0, gross - allowance);
  let matched: TaxBracket | undefined;

  for (const bracket of country.taxBrackets) {
    if (taxable > bracket.min) matched = bracket;
  }

  if (!matched) return undefined;

  if (country.slug === "uk") {
    if (matched.rate === 0.2) return "Basic (20%)";
    if (matched.rate === 0.4) return "Higher (40%)";
    if (matched.rate === 0.45) return "Additional (45%)";
  }

  return `${Math.round(matched.rate * 100)}%`;
}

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

function socialSecurityFor(
  country: Country,
  gross: number,
  options: SalaryOptions = {}
): number {
  if (country.slug === "germany") {
    const childless = options.germanyChildless !== false;
    const kvBand = childless ? 0.2175 : 0.2115;
    return calculateSocialSecurity(
      gross,
      withInfiniteMax([
        { min: 0, max: 69750, rate: kvBand },
        { min: 69750, max: 101400, rate: 0.106 },
      ])
    );
  }
  if (country.slug === "france") {
    return franceEmployeeSocial(gross).total;
  }
  if (country.slug === "mexico") {
    return mexicoImssWorker(gross);
  }
  if (country.slug === "canada" && (options.provinceCode ?? "ON") === "QC") {
    return quebecEmployeeSocial(gross);
  }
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
  taxable: number,
  skipCess = false
): number {
  let result = tax;

  if (country.taxCredit) {
    result = Math.max(0, result - country.taxCredit);
  }

  if (country.lowIncomeCredit && gross <= country.lowIncomeCredit.maxIncome) {
    result = Math.max(0, result - country.lowIncomeCredit.amount);
  }

  if (country.rebate && taxable <= country.rebate.taxableIncomeLimit) {
    result = Math.max(0, result - Math.min(result, country.rebate.maxRebate));
  }

  if (country.taxReduction) {
    const { zeroUntil, fadeUntil, fadeIntercept, fadeSlope } =
      country.taxReduction;
    if (gross <= zeroUntil) {
      result = 0;
    } else if (gross <= fadeUntil) {
      result = Math.max(0, result - (fadeIntercept - fadeSlope * gross));
    }
  }

  if (country.taxOnTaxRate && !skipCess) {
    result *= 1 + country.taxOnTaxRate;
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

function usLocalTaxFor(
  gross: number,
  stateTax: number,
  state: UsStateTax | undefined,
  local: UsLocalOption | undefined
): { amount: number; label?: string } {
  if (!state || state.slug !== "new-york" || !local || local === "none") {
    return { amount: 0 };
  }
  if (local === "nyc") {
    return {
      amount: calculateTaxFromBrackets(
        gross,
        withInfiniteMax(NYC_RESIDENT_BRACKETS),
        state.deduction
      ),
      label: "NYC resident tax",
    };
  }
  return {
    amount: stateTax * YONKERS_RESIDENT_SURCHARGE,
    label: "Yonkers resident surcharge",
  };
}

const GERMANY_DISPLAY_ALLOWANCE = 1230 + 36;

interface TaxResult {
  total: number;
  federal?: number;
  provincial?: number;
  provinceName?: string;
  state?: number;
  stateName?: string;
  soli?: number;
  inhabitantTax?: number;
  localTax?: number;
  localTaxLabel?: string;
  churchTax?: number;
  allowance?: number;
  taxable?: number;
}

function taxFor(
  country: Country,
  gross: number,
  socialSecurity: number,
  province: CanadaProvince | undefined,
  state: UsStateTax | undefined,
  options: SalaryOptions,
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

  if (country.slug === "germany") {
    const de = germanyAnnualTax(
      gross,
      socialSecurity,
      options.germanySteuerklasse ?? "I",
      options.germanyChurchTaxRate ?? 0
    );
    return {
      total: de.est + de.soli,
      federal: de.est,
      soli: de.soli,
      churchTax: de.churchTax,
      allowance: GERMANY_DISPLAY_ALLOWANCE,
      taxable: de.zve,
    };
  }

  if (country.slug === "japan") {
    const includeInhabitant = options.japanInhabitantTax !== false;
    const jp = japanEmploymentTax(gross, socialSecurity, includeInhabitant);
    return {
      total: jp.nationalTax,
      federal: jp.nationalTax,
      inhabitantTax: jp.inhabitantTax,
      allowance: jp.kyuyoKojo + jp.kisoKojo,
      taxable: jp.taxable,
    };
  }

  if (country.slug === "france") {
    const social = franceEmployeeSocial(gross);
    const netImposable = Math.max(0, gross - social.deductible);
    const frais = franceFraisProfessionnels(netImposable);
    const frTaxable = Math.max(0, netImposable - frais);
    const tax = calculateTaxFromBrackets(frTaxable, brackets, 0);
    return {
      total: tax,
      federal: tax,
      allowance: frais,
      taxable: frTaxable,
    };
  }

  if (country.slug === "netherlands") {
    const box1 = calculateTaxFromBrackets(taxBase, brackets, allowance);
    const tax = includeCredits ? netherlandsBox1Tax(box1, gross) : box1;
    return { total: tax, federal: tax };
  }

  if (country.slug === "italy") {
    const irpef = calculateTaxFromBrackets(taxBase, brackets, allowance);
    const tax = includeCredits
      ? italyIrpefAfterCredits(irpef, taxBase)
      : irpef;
    return { total: tax, federal: tax, taxable: taxBase };
  }

  if (country.slug === "spain") {
    const region = options.spainRegion ?? "general";
    const irpf = spainIrpf(taxBase, region);
    return {
      total: irpf.total,
      federal: irpf.state,
      state: irpf.regional,
      stateName: spainRegionLabel(region),
    };
  }

  if (country.slug === "india") {
    const raw = calculateTaxFromBrackets(taxBase, brackets, allowance);
    const afterRebate = includeCredits
      ? applyCredits(country, raw, gross, taxable, true)
      : raw;
    if (!includeCredits) {
      return { total: afterRebate, federal: afterRebate };
    }
    const withSurcharge = indiaTaxAfterSurchargeAndCess(
      afterRebate,
      taxable,
      (income) => calculateTaxFromBrackets(income, brackets, 0)
    );
    return { total: withSurcharge.tax, federal: withSurcharge.tax };
  }

  if (province) {
    const combined = calculateCombinedCanadaTax(
      taxBase,
      brackets,
      allowance,
      withInfiniteMax(province.taxBrackets),
      province.personalAllowance
    );
    let federal = credit(combined.federalTax);
    if (province.code === "QC") {
      federal = Math.max(0, federal - quebecAbatement(federal));
    }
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
    const local = usLocalTaxFor(gross, stateTax, state, options.usLocal);
    return {
      total: federal + stateTax,
      federal,
      state: stateTax,
      stateName: state.name,
      localTax: local.amount,
      localTaxLabel: local.label,
    };
  }

  return { total: federal, federal };
}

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

  const socialSecurity = socialSecurityFor(country, gross, options);
  const healthContribution = healthFor(country, gross, socialSecurity);
  const tax = taxFor(country, gross, socialSecurity, province, state, options);
  const churchTax = tax.churchTax ?? 0;
  const inhabitantTax = tax.inhabitantTax ?? 0;
  const localTax = tax.localTax ?? 0;
  const soli = tax.soli ?? 0;

  const allowance = Math.min(
    tax.allowance ?? allowanceFor(country, gross),
    gross
  );
  const taxBase = Math.max(
    0,
    gross - (country.deductSocialSecurityFromTaxBase ? socialSecurity : 0)
  );
  const taxable = tax.taxable ?? Math.max(0, taxBase - allowance);

  const nextSocialSecurity = socialSecurityFor(country, gross + 1, options);
  const nextTax = taxFor(
    country,
    gross + 1,
    nextSocialSecurity,
    province,
    state,
    options,
    false
  );
  const thisNoCredit = taxFor(
    country,
    gross,
    socialSecurity,
    province,
    state,
    options,
    false
  );
  const nextBurden =
    nextTax.total +
    (nextTax.churchTax ?? 0) +
    (nextTax.inhabitantTax ?? 0) +
    (nextTax.localTax ?? 0);
  const thisBurden =
    thisNoCredit.total +
    (thisNoCredit.churchTax ?? 0) +
    (thisNoCredit.inhabitantTax ?? 0) +
    (thisNoCredit.localTax ?? 0);

  const net =
    gross -
    tax.total -
    socialSecurity -
    healthContribution -
    churchTax -
    inhabitantTax -
    localTax;

  return {
    gross,
    allowance,
    taxable,
    incomeTax: tax.total,
    socialSecurity,
    socialSecurityLabel:
      country.slug === "canada" && province?.code === "QC"
        ? "QPP, QPIP & EI"
        : country.socialSecurityLabel,
    healthContribution,
    healthLabel: country.healthContribution?.label,
    net,
    churchTax: churchTax > 0 ? churchTax : undefined,
    soli: soli > 0 ? soli : undefined,
    inhabitantTax: inhabitantTax > 0 ? inhabitantTax : undefined,
    localTax: localTax > 0 ? localTax : undefined,
    localTaxLabel: tax.localTaxLabel,
    effectiveRate:
      gross > 0
        ? ((tax.total +
            socialSecurity +
            healthContribution +
            churchTax +
            inhabitantTax +
            localTax) /
            gross) *
          100
        : 0,
    marginalRate: gross >= 0 ? Math.max(0, (nextBurden - thisBurden) * 100) : 0,
    federalTax: tax.federal,
    provincialTax: tax.provincial,
    provinceName: tax.provinceName,
    stateTax: tax.state,
    stateName: tax.stateName,
    stateTaxable:
      state && state.taxesWages
        ? Math.max(0, gross - state.deduction)
        : undefined,
    taxBracketLabel: taxBracketLabel(country, gross),
  };
}

function formatMoney(country: Country, amount: number): string {
  const rounded = Math.round(amount);
  const formatted = Math.abs(rounded).toLocaleString("en-GB");
  return rounded < 0
    ? `-${country.currencySymbol}${formatted}`
    : `${country.currencySymbol}${formatted}`;
}

export function describeIncomeTaxSample(country: Country, gross: number): string {
  const result = calculateSalaryBreakdown(country, gross);
  const fmt = (value: number) => formatMoney(country, value);
  const parts = [
    `Tax-free allowance ${fmt(result.allowance)}. Taxable income ${fmt(result.taxable)}.`,
  ];

  const slices: string[] = [];
  for (const bracket of country.taxBrackets) {
    if (result.taxable <= bracket.min) break;
    const amount = Math.min(result.taxable, bracket.max ?? Infinity) - bracket.min;
    if (amount <= 0) continue;
    const percent = bracket.rate * 100;
    const rateLabel = Number.isInteger(percent) ? String(percent) : percent.toFixed(2);
    slices.push(`Tax at ${rateLabel}% on ${fmt(amount)} = ${fmt(amount * bracket.rate)}`);
  }
  if (slices.length > 0) parts.push(`${slices.join(". ")}.`);

  const incomeTax =
    result.federalTax ??
    result.incomeTax - (result.stateTax ?? 0) - (result.provincialTax ?? 0);
  parts.push(`Total income tax ${fmt(incomeTax)}.`);
  if (result.socialSecurity > 0) {
    parts.push(`${country.socialSecurityLabel} ${fmt(result.socialSecurity)}.`);
  }
  if (result.healthContribution > 0 && result.healthLabel) {
    parts.push(`${result.healthLabel} ${fmt(result.healthContribution)}.`);
  }
  if (result.inhabitantTax) {
    parts.push(`Inhabitant tax ${fmt(result.inhabitantTax)}.`);
  }
  if (result.soli) {
    parts.push(`Solidaritätszuschlag ${fmt(result.soli)}.`);
  }
  parts.push(`Net ${fmt(result.net)}.`);
  return parts.join(" ");
}
