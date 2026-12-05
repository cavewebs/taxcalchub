import { countries } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { usStates } from "@/data/us-states";
import { usStateTaxes } from "@/data/us-state-tax";
import { COMPARE_PAIRS } from "@/data/compare-pairs";
import { clusterForPath, normalizePath } from "@/data/locale-routes";
import { getLocationById } from "@/lib/compare-locations";

/**
 * Sitemap lastmod values come from published data dates or editorial copy
 * dates, never from Date.now() / build time. IndexNow diffs lastmod, so a
 * shared build timestamp would ping every URL on every deploy.
 */

/** Last editorial pass on freelance role pages (no per-role lastUpdated). */
export const FREELANCE_CONTENT_DATE = "2026-01-01";

/** Privacy, terms, about: last time the copy itself changed. */
const LEGAL_DATES: Record<string, string> = {
  "/about": "2026-01-01",
  "/privacy": "2026-01-01",
  "/terms": "2026-01-01",
};

function day(iso: string): Date {
  return new Date(`${iso}T00:00:00.000Z`);
}

function maxIso(dates: string[]): string {
  if (dates.length === 0) {
    throw new Error("maxIso needs at least one date");
  }
  return dates.reduce((latest, value) => (value > latest ? value : latest));
}

const COUNTRY_DATES = Object.fromEntries(
  countries.map((country) => [country.slug, country.lastUpdated])
);
const VAT_DATES = Object.fromEntries(
  vatRates.map((country) => [country.slug, country.lastUpdated])
);
const SALES_TAX_DATES = Object.fromEntries(
  usStates.map((state) => [state.slug, state.lastUpdated])
);
const STATE_INCOME_DATES = Object.fromEntries(
  usStateTaxes.map((state) => [state.slug, state.lastUpdated])
);

const LATEST_COUNTRY = maxIso(Object.values(COUNTRY_DATES));
const LATEST_VAT = maxIso(Object.values(VAT_DATES));
const LATEST_SALES_TAX = maxIso(Object.values(SALES_TAX_DATES));
const LATEST_STATE_INCOME = maxIso(Object.values(STATE_INCOME_DATES));

function locationDate(id: string): string | null {
  const location = getLocationById(id);
  if (!location) return null;
  if (location.stateSlug && STATE_INCOME_DATES[location.stateSlug]) {
    return STATE_INCOME_DATES[location.stateSlug];
  }
  if (location.countrySlug && COUNTRY_DATES[location.countrySlug]) {
    return COUNTRY_DATES[location.countrySlug];
  }
  return null;
}

function comparePairDate(slug: string): string | null {
  const pair = COMPARE_PAIRS.find((item) => item.slug === slug);
  if (!pair) return null;
  const ids = [pair.query.from, ...pair.query.to];
  const dates = ids
    .map((id) => locationDate(id))
    .filter((value): value is string => Boolean(value));
  return dates.length > 0 ? maxIso(dates) : null;
}

function dataDateForPath(path: string): string | null {
  const normalized = normalizePath(path);

  const legal = LEGAL_DATES[normalized];
  if (legal) return legal;

  const salaryState = normalized.match(
    /^\/salary\/salary-after-tax\/us\/([^/]+)$/
  );
  if (salaryState) return STATE_INCOME_DATES[salaryState[1]] ?? null;

  const salaryGuide = normalized.match(
    /^\/salary\/salary-after-tax\/([^/]+)\/guide$/
  );
  if (salaryGuide) return COUNTRY_DATES[salaryGuide[1]] ?? null;

  const salaryCountry = normalized.match(/^\/salary\/salary-after-tax\/([^/]+)$/);
  if (salaryCountry) return COUNTRY_DATES[salaryCountry[1]] ?? null;

  const vatGuide = normalized.match(/^\/tax\/vat-rates\/([^/]+)\/guide$/);
  if (vatGuide) return VAT_DATES[vatGuide[1]] ?? null;

  const vatCountry = normalized.match(/^\/tax\/vat-rates\/([^/]+)$/);
  if (vatCountry) return VAT_DATES[vatCountry[1]] ?? null;

  const salesTax = normalized.match(/^\/tax\/sales-tax\/([^/]+)$/);
  if (salesTax) return SALES_TAX_DATES[salesTax[1]] ?? null;

  const role = normalized.match(/^\/freelance\/freelance-rate\/([^/]+)$/);
  if (role) return FREELANCE_CONTENT_DATE;

  const pair = normalized.match(/^\/compare\/salary\/([^/]+)$/);
  if (pair) return comparePairDate(pair[1]);

  switch (normalized) {
    case "/":
    case "/salary":
    case "/salary/salary-after-tax":
    case "/salary/take-home-pay":
    case "/salary/salary-to-hourly":
    case "/guides":
    case "/compare":
    case "/compare/salary":
      return LATEST_COUNTRY;
    case "/tax":
    case "/tax/vat-calculator":
    case "/tax/vat-rates":
    case "/compare/vat-rates":
      return LATEST_VAT;
    case "/tax/sales-tax":
    case "/compare/us-sales-tax":
      return LATEST_SALES_TAX;
    case "/freelance":
    case "/freelance/freelance-rate":
    case "/freelance/freelance-rate-calculator":
    case "/freelance/day-rate-to-salary":
    case "/freelance/hourly-to-annual":
      return FREELANCE_CONTENT_DATE;
    default:
      break;
  }

  return null;
}

/**
 * lastmod for a sitemap path. Locale URLs inherit the English counterpart's
 * data date via PAGE_CLUSTERS (e.g. /fr/salaire-brut-net follows France).
 */
export function sitemapLastmod(path: string): Date {
  const direct = dataDateForPath(path);
  if (direct) return day(direct);

  const cluster = clusterForPath(path);
  const english = cluster?.pages.en;
  if (english) {
    const fromEnglish = dataDateForPath(english);
    if (fromEnglish) return day(fromEnglish);
  }

  return day(LATEST_COUNTRY);
}

export function sitemapLastmodIso(path: string): string {
  return sitemapLastmod(path).toISOString().slice(0, 10);
}

export const SITEMAP_DATE_SAMPLES = {
  latestCountry: LATEST_COUNTRY,
  latestVat: LATEST_VAT,
  latestSalesTax: LATEST_SALES_TAX,
  latestStateIncome: LATEST_STATE_INCOME,
};
