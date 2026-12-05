import type { Locale } from "@/data/locale-routes";

const INTL: Record<Locale, string> = {
  en: "en-GB",
  "pt-BR": "pt-BR",
  de: "de-DE",
};

export function formatLocaleNumber(
  amount: number,
  locale: Locale,
  decimals: number = 2
): string {
  return new Intl.NumberFormat(INTL[locale], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function formatLocaleMoney(
  amount: number,
  locale: Locale,
  currency: string
): string {
  return new Intl.NumberFormat(INTL[locale], {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** `value` is the percent number (17 means 17%). */
export function formatLocalePercent(
  value: number,
  locale: Locale,
  decimals: number = 1
): string {
  return new Intl.NumberFormat(INTL[locale], {
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
}
