import { getCountryBySlug } from "@/data/countries";
import { convertAmount, hasFxRate } from "@/data/fx-rates";
import { calculateSalaryBreakdown } from "@/lib/salary";
import {
  getLocationById,
  type CompareLocation,
} from "@/lib/compare-locations";

export const MAX_COMPARE_TO = 8;

export interface CompareQuery {
  salary: number;
  currency: string;
  from: string;
  to: string[];
}

export const COMPARE_QUERY_DEFAULTS: CompareQuery = {
  salary: 80000,
  currency: "USD",
  from: "us-al",
  to: ["us-ny", "us-dc"],
};

export interface TakeHomeAmounts {
  gross: number;
  federalTax: number;
  regionalTax: number;
  socialSecurity: number;
  healthContribution: number;
  incomeTax: number;
  totalDeductions: number;
  net: number;
  monthly: number;
}

export interface TakeHomeRow {
  location: CompareLocation;
  isStart: boolean;
  socialLabel: string;
  regionalLabel: string;
  healthLabel?: string;
  local: TakeHomeAmounts;
  display: TakeHomeAmounts;
  effectiveRate: number;
  diffVsStart: number;
  isBest: boolean;
}

export interface TakeHomeComparison {
  query: CompareQuery;
  start: TakeHomeRow;
  rows: TakeHomeRow[];
  bestId: string;
}

function uniqueIds(ids: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const id of ids) {
    const location = getLocationById(id);
    if (!location || seen.has(location.id)) continue;
    seen.add(location.id);
    result.push(location.id);
  }
  return result;
}

export function parseCompareQuery(
  search: string | URLSearchParams
): CompareQuery {
  const params =
    typeof search === "string"
      ? new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
      : search;

  const salaryRaw = params.get("salary");
  const parsedSalary = salaryRaw === null ? NaN : Number(salaryRaw);
  const salary =
    Number.isFinite(parsedSalary) && parsedSalary >= 0
      ? parsedSalary
      : COMPARE_QUERY_DEFAULTS.salary;

  const currencyRaw = (params.get("cur") ?? "").toUpperCase();
  const currency = hasFxRate(currencyRaw)
    ? currencyRaw
    : COMPARE_QUERY_DEFAULTS.currency;

  const fromLocation =
    getLocationById(params.get("from") ?? "") ??
    getLocationById(COMPARE_QUERY_DEFAULTS.from)!;

  const toParam = params.get("to");
  const toSource =
    toParam === null
      ? COMPARE_QUERY_DEFAULTS.to
      : toParam.trim() === ""
        ? []
        : toParam.split(",");
  const to = uniqueIds(toSource)
    .filter((id) => id !== fromLocation.id)
    .slice(0, MAX_COMPARE_TO);

  return {
    salary,
    currency,
    from: fromLocation.id,
    to,
  };
}

export function serializeCompareQuery(query: CompareQuery): string {
  const params = new URLSearchParams();
  params.set("salary", String(query.salary));
  params.set("cur", query.currency);
  params.set("from", query.from);
  params.set("to", query.to.join(","));
  return params.toString();
}

/** Switch the starting location and keep the previous start in the comparison list. */
export function moveStart(query: CompareQuery, nextFrom: string): CompareQuery {
  const next = getLocationById(nextFrom);
  if (!next || next.id === query.from) return query;
  const rest = query.to.filter((id) => id !== next.id);
  const to = uniqueIds([query.from, ...rest]).slice(0, MAX_COMPARE_TO);
  return { ...query, from: next.id, to };
}

function rowFor(
  location: CompareLocation,
  query: CompareQuery,
  isStart: boolean
): Omit<TakeHomeRow, "diffVsStart" | "isBest"> {
  const country = getCountryBySlug(location.countrySlug);
  if (!country) {
    throw new Error(`Missing country for ${location.id}`);
  }

  const localGross = convertAmount(query.salary, query.currency, location.currency);
  const breakdown = calculateSalaryBreakdown(country, localGross, {
    stateCode: location.stateSlug,
    provinceCode: location.provinceCode,
    usLocal: location.usLocal,
  });

  const stateOrProvincial = breakdown.stateTax ?? breakdown.provincialTax ?? 0;
  const localTax = breakdown.localTax ?? 0;
  const regionalTax = stateOrProvincial + localTax;
  const regionalLabel = breakdown.localTaxLabel
    ? `${breakdown.stateName ?? "State"} + ${breakdown.localTaxLabel}`
    : breakdown.stateName
      ? `${breakdown.stateName} tax`
      : breakdown.provinceName
        ? `${breakdown.provinceName} tax`
        : "Regional tax";
  const federalTax =
    breakdown.federalTax ?? breakdown.incomeTax - stateOrProvincial;
  const incomeTax = breakdown.incomeTax + localTax;
  const totalDeductions =
    incomeTax +
    breakdown.socialSecurity +
    breakdown.healthContribution +
    (breakdown.churchTax ?? 0) +
    (breakdown.inhabitantTax ?? 0);
  const toDisplay = (amount: number) =>
    convertAmount(amount, location.currency, query.currency);

  const local: TakeHomeAmounts = {
    gross: localGross,
    federalTax,
    regionalTax,
    socialSecurity: breakdown.socialSecurity,
    healthContribution: breakdown.healthContribution,
    incomeTax,
    totalDeductions,
    net: breakdown.net,
    monthly: breakdown.net / 12,
  };

  return {
    location,
    isStart,
    socialLabel: breakdown.socialSecurityLabel ?? country.socialSecurityLabel,
    regionalLabel,
    healthLabel: breakdown.healthLabel,
    local,
    display: {
      gross: toDisplay(local.gross),
      federalTax: toDisplay(local.federalTax),
      regionalTax: toDisplay(local.regionalTax),
      socialSecurity: toDisplay(local.socialSecurity),
      healthContribution: toDisplay(local.healthContribution),
      incomeTax: toDisplay(local.incomeTax),
      totalDeductions: toDisplay(local.totalDeductions),
      net: toDisplay(local.net),
      monthly: toDisplay(local.net) / 12,
    },
    effectiveRate: breakdown.effectiveRate,
  };
}

export function compareTakeHome(input: CompareQuery): TakeHomeComparison {
  const query = parseCompareQuery(serializeCompareQuery(input));
  const startLocation = getLocationById(query.from);
  if (!startLocation) {
    throw new Error(`Unknown starting location ${query.from}`);
  }

  const locations = [
    startLocation,
    ...query.to
      .map((id) => getLocationById(id))
      .filter((item): item is CompareLocation => Boolean(item)),
  ];

  const drafted = locations.map((location, index) =>
    rowFor(location, query, index === 0)
  );
  const startNet = drafted[0]?.display.net ?? 0;
  const bestNet = Math.max(...drafted.map((row) => row.display.net));
  const bestId =
    drafted.find((row) => row.display.net === bestNet)?.location.id ??
    startLocation.id;

  const rows: TakeHomeRow[] = drafted.map((row) => ({
    ...row,
    diffVsStart: row.display.net - startNet,
    isBest: row.display.net === bestNet && drafted.length > 1,
  }));

  return {
    query,
    start: rows[0],
    rows,
    bestId,
  };
}

export function compareHref(query: CompareQuery, path = "/compare/salary"): string {
  return `${path}?${serializeCompareQuery(query)}`;
}
