/**
 * India new-regime surcharge and marginal relief, AY 2026-27 / FY 2026-27.
 *
 * Sources:
 * - Income Tax Department, new tax regime for salaried (FY 2026-27):
 *   https://www.incometax.gov.in/iec/foportal/
 * - Finance Act 2026 / Income-tax Act 2025 s.202 rates; surcharge 10% above
 *   ₹50 lakh, 15% above ₹1 crore, 25% above ₹2 crore. The 37% slab does not
 *   apply under the new regime. Health and education cess 4% after surcharge.
 * - Marginal relief: income tax + surcharge cannot exceed tax at the previous
 *   threshold plus the excess of income over that threshold.
 *
 * Rebate (formerly 87A) of up to ₹60,000 at total income ≤ ₹12 lakh is applied
 * before surcharge. Surcharge only starts at ₹50 lakh, so the two do not overlap.
 */

export const INDIA_SURCHARGE_50L = 5_000_000;
export const INDIA_SURCHARGE_1CR = 10_000_000;
export const INDIA_SURCHARGE_2CR = 20_000_000;
export const INDIA_CESS = 0.04;

export function indiaSurchargeRate(totalIncome: number): number {
  if (totalIncome > INDIA_SURCHARGE_2CR) return 0.25;
  if (totalIncome > INDIA_SURCHARGE_1CR) return 0.15;
  if (totalIncome > INDIA_SURCHARGE_50L) return 0.1;
  return 0;
}

function previousThreshold(totalIncome: number): number | null {
  if (totalIncome > INDIA_SURCHARGE_2CR) return INDIA_SURCHARGE_2CR;
  if (totalIncome > INDIA_SURCHARGE_1CR) return INDIA_SURCHARGE_1CR;
  if (totalIncome > INDIA_SURCHARGE_50L) return INDIA_SURCHARGE_50L;
  return null;
}

/**
 * `taxAt` must return new-regime income tax before surcharge and cess at a
 * given total income (after the ₹75,000 standard deduction).
 */
export function indiaTaxAfterSurchargeAndCess(
  taxBeforeSurcharge: number,
  totalIncome: number,
  taxAt: (income: number) => number
): { tax: number; surcharge: number; cess: number } {
  const rate = indiaSurchargeRate(totalIncome);
  let surcharge = taxBeforeSurcharge * rate;
  const threshold = previousThreshold(totalIncome);
  if (threshold !== null) {
    const taxAtThreshold = taxAt(threshold);
    const surchargeAtThreshold =
      taxAtThreshold * indiaSurchargeRate(threshold);
    const cap =
      taxAtThreshold +
      surchargeAtThreshold +
      (totalIncome - threshold);
    const withSurcharge = taxBeforeSurcharge + surcharge;
    if (withSurcharge > cap) {
      surcharge = Math.max(0, cap - taxBeforeSurcharge);
    }
  }
  const cess = (taxBeforeSurcharge + surcharge) * INDIA_CESS;
  return {
    tax: taxBeforeSurcharge + surcharge + cess,
    surcharge,
    cess,
  };
}
