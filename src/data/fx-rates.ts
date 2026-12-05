/**
 * ECB euro foreign-exchange reference rates.
 * Units of each currency per 1 euro. Convert A→B as amount * (rateB / rateA).
 *
 * Source: European Central Bank eurofxref-daily.xml
 * https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
 * Policy page: https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
 */
export const FX_DATE = "2026-12-04";
export const FX_DATE_LABEL = "4 December 2026";
export const FX_SOURCE_LABEL = "ECB euro reference rates";
export const FX_SOURCE_URL =
  "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";

/** Currency units per €1. EUR is 1 by definition. */
export const FX_PER_EUR: Record<string, number> = {
  EUR: 1,
  USD: 1.0801,
  JPY: 173.95,
  GBP: 0.83413,
  PLN: 4.449,
  CHF: 0.9223,
  AUD: 1.6444,
  BRL: 6.1604,
  CAD: 1.5412,
  INR: 100.427,
  MXN: 21.3902,
  SGD: 1.4002,
};

export const FX_CURRENCIES = Object.keys(FX_PER_EUR);

export const FX_CURRENCY_LABELS: Record<string, string> = {
  EUR: "Euro",
  USD: "US dollar",
  GBP: "Pound sterling",
  CAD: "Canadian dollar",
  AUD: "Australian dollar",
  JPY: "Japanese yen",
  CHF: "Swiss franc",
  PLN: "Polish zloty",
  BRL: "Brazilian real",
  INR: "Indian rupee",
  MXN: "Mexican peso",
  SGD: "Singapore dollar",
};

export function convertAmount(
  amount: number,
  fromCurrency: string,
  toCurrency: string
): number {
  if (fromCurrency === toCurrency) return amount;
  const fromRate = FX_PER_EUR[fromCurrency];
  const toRate = FX_PER_EUR[toCurrency];
  if (fromRate === undefined || toRate === undefined) {
    throw new Error(`No ECB rate for ${fromCurrency}→${toCurrency}`);
  }
  return amount * (toRate / fromRate);
}

export function hasFxRate(currency: string): boolean {
  return currency in FX_PER_EUR;
}
