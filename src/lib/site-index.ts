import { countries } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { usStates } from "@/data/us-states";
import { usStateTaxes } from "@/data/us-state-tax";
import { canadaProvinces } from "@/data/canada-provinces";
import { freelanceRoles } from "@/data/freelance-roles";
import { COMPARE_PAIRS, comparePairLabel } from "@/data/compare-pairs";

export interface SiteEntry {
  title: string;
  href: string;
  group: string;
  note?: string;
}

export interface SiteGroup {
  label: string;
  href: string;
  description: string;
}

/**
 * Single source of truth for navigation, search and footer counts.
 * Everything is derived from the data files so a new country or state
 * cannot leave a stale "18 countries" claim behind.
 */
export const siteStats = {
  countries: countries.length,
  vatRates: vatRates.length,
  states: usStates.length,
  roles: freelanceRoles.length,
  salaryGuides: countries.length,
  vatGuides: vatRates.length,
  get guides() {
    return this.salaryGuides + this.vatGuides;
  },
  get calculators() {
    return calculators.length;
  },
};

export const calculatorGroups: SiteGroup[] = [
  {
    label: "Salary",
    href: "/salary",
    description: "Take-home pay after income tax and social security.",
  },
  {
    label: "Tax",
    href: "/tax",
    description: "VAT, GST and US sales tax, by country and state.",
  },
  {
    label: "Freelance",
    href: "/freelance",
    description: "Rates, day rates and annual equivalents.",
  },
];

export const calculators: SiteEntry[] = [
  {
    title: "Salary After Tax Calculator",
    href: "/salary/salary-after-tax",
    group: "Salary",
    note: `${siteStats.countries} countries`,
  },
  {
    title: "Take-Home Pay Calculator",
    href: "/salary/take-home-pay",
    group: "Salary",
    note: "Weekly, bi-weekly, monthly",
  },
  {
    title: "Salary to Hourly Converter",
    href: "/salary/salary-to-hourly",
    group: "Salary",
    note: "Hourly, daily, weekly",
  },
  {
    title: "VAT Calculator",
    href: "/tax/vat-calculator",
    group: "Tax",
    note: "Add or remove VAT",
  },
  {
    title: "VAT Rates by Country",
    href: "/tax/vat-rates",
    group: "Tax",
    note: `${siteStats.vatRates} countries`,
  },
  {
    title: "US Sales Tax Calculator",
    href: "/tax/sales-tax",
    group: "Tax",
    note: "50 states + DC",
  },
  {
    title: "Freelance Rate Calculator",
    href: "/freelance/freelance-rate-calculator",
    group: "Freelance",
    note: "Hourly and day rates",
  },
  {
    title: "Day Rate to Salary",
    href: "/freelance/day-rate-to-salary",
    group: "Freelance",
    note: "Contractor day rate",
  },
  {
    title: "Hourly to Annual Salary",
    href: "/freelance/hourly-to-annual",
    group: "Freelance",
    note: "Annual, monthly, weekly",
  },
];

export const guides: SiteEntry[] = [
  ...countries.map((country) => ({
    title: `${country.name} income tax guide`,
    href: `/salary/salary-after-tax/${country.slug}/guide`,
    group: "Salary guides",
    note: country.taxYear,
  })),
  ...vatRates.map((country) => ({
    title: `${country.name} VAT guide`,
    href: `/tax/vat-rates/${country.slug}/guide`,
    group: "VAT guides",
    note: country.taxYear,
  })),
];

export const comparisons: SiteEntry[] = [
  {
    title: "Take-home pay comparison",
    href: "/compare/salary",
    group: "Compare",
    note: "US states and countries",
  },
  ...COMPARE_PAIRS.map((pair) => ({
    title: `${comparePairLabel(pair)} take-home`,
    href: `/compare/salary/${pair.slug}`,
    group: "Compare",
    note: `${pair.query.salary.toLocaleString("en-GB")} ${pair.query.currency}`,
  })),
  {
    title: "VAT Rates Comparison",
    href: "/compare/vat-rates",
    group: "Compare",
    note: "Sortable table",
  },
  {
    title: "US Sales Tax Comparison",
    href: "/compare/us-sales-tax",
    group: "Compare",
    note: "Sortable table and map",
  },
];

export const siteIndex: SiteEntry[] = [
  ...calculators,
  ...countries.map((country) => ({
    title: `${country.name} salary after tax`,
    href: `/salary/salary-after-tax/${country.slug}`,
    group: "Salary by country",
    note: country.currency,
  })),
  ...vatRates.map((country) => ({
    title: `${country.name} VAT rates`,
    href: `/tax/vat-rates/${country.slug}`,
    group: "VAT by country",
    note: `${country.standardRate}% standard`,
  })),
  ...usStates.map((state) => ({
    title: `${state.name} sales tax`,
    href: `/tax/sales-tax/${state.slug}`,
    group: "US sales tax",
    note: `${state.combinedRate}% combined`,
  })),
  ...freelanceRoles.map((role) => ({
    title: `${role.name} freelance rates`,
    href: `/freelance/freelance-rate/${role.slug}`,
    group: "Freelance roles",
    note: `$${role.avgHourlyRate}/hr`,
  })),
  ...comparisons,
  ...guides,
];

function score(entry: SiteEntry, query: string): number {
  const title = entry.title.toLowerCase();
  const group = entry.group.toLowerCase();
  const note = (entry.note ?? "").toLowerCase();

  if (title === query) return 100;
  if (title.startsWith(query)) return 80;
  if (title.includes(query)) return 60;
  if (group.startsWith(query)) return 40;
  if (group.includes(query)) return 30;
  if (note.includes(query)) return 15;

  // Every word must appear somewhere, so "uk salary" still finds the UK page.
  const words = query.split(/\s+/).filter(Boolean);
  const haystack = `${title} ${group} ${note}`;
  if (words.length > 1 && words.every((word) => haystack.includes(word))) {
    return 20;
  }
  return 0;
}

export function searchSite(query: string, limit: number = 12): SiteEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...calculators, ...comparisons].slice(0, limit);
  }

  return siteIndex
    .map((entry) => ({ entry, value: score(entry, normalized) }))
    .filter(({ value }) => value > 0)
    .sort((a, b) => b.value - a.value || a.entry.title.length - b.entry.title.length)
    .slice(0, limit)
    .map(({ entry }) => entry);
}

const updateDates = [
  ...countries,
  ...vatRates,
  ...usStates,
  ...canadaProvinces,
  ...usStateTaxes,
]
  .map((item) => item.lastUpdated)
  .sort();

export const latestUpdate = updateDates[updateDates.length - 1];
export const earliestUpdate = updateDates[0];

export function formatUpdateDate(iso?: string): string {
  if (!iso) return "Checked against official sources";
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
