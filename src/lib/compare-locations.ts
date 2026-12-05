import { countries, getCountryBySlug, type Country } from "@/data/countries";
import { canadaProvinces, getProvinceByCode } from "@/data/canada-provinces";
import {
  getStateTaxBySlug,
  usStateTaxes,
  type UsLocalOption,
  type UsStateTax,
} from "@/data/us-state-tax";

export type LocationKind = "country" | "us-state" | "ca-province";

export interface CompareLocation {
  id: string;
  kind: LocationKind;
  label: string;
  shortLabel: string;
  group: string;
  countrySlug: string;
  stateSlug?: string;
  provinceCode?: string;
  usLocal?: UsLocalOption;
  currency: string;
  currencySymbol: string;
  taxYear: string;
  caveats: string[];
  href: string;
}

function usId(state: UsStateTax): string {
  return `us-${state.abbreviation.toLowerCase()}`;
}

function countryCaveats(country: Country): string[] {
  const notes: string[] = [];
  switch (country.slug) {
    case "us":
      notes.push("Federal tax only in this row. Pick a US state to add state income tax.");
      break;
    case "germany":
      notes.push(
        "Germany uses the §32a EStG 2026 formula for Steuerklasse I. Solidaritätszuschlag is included. The employee social-insurance rate uses the 2.9% average Zusatzbeitrag, not a specific Krankenkasse."
      );
      break;
    case "switzerland":
      notes.push(
        "The rate scale is a simplified federal-plus-Zurich schedule, not the official federal tariff."
      );
      break;
    case "ireland":
      notes.push(
        "Employee PRSI uses the 2026 full-year blend of 4.2% and 4.35% (4.2375%) and is charged only above the €18,304 annualised weekly exemption."
      );
      break;
    case "india":
      notes.push(
        "New-regime surcharge (10/15/25%) and marginal relief are included. The 4% cess is applied after surcharge."
      );
      break;
    case "canada":
      notes.push(
        "Ontario is used when Canada is selected without a province. Provincial surtaxes and most credits are not modelled."
      );
      break;
    default:
      break;
  }
  return notes;
}

function stateCaveats(state: UsStateTax): string[] {
  const notes = [
        `State wage tax uses Tax Foundation ${state.taxYear} tables (as of 1 January 2026).`,
  ];
  if (state.note) notes.push(state.note);
  return notes;
}

function buildLocations(): CompareLocation[] {
  const list: CompareLocation[] = [];

  for (const country of countries) {
    if (country.slug === "canada") {
      continue;
    }
    list.push({
      id: country.slug,
      kind: "country",
      label:
        country.slug === "us" ? "United States (federal only)" : country.name,
      shortLabel: country.slug === "us" ? "US (federal only)" : country.name,
      group: "Countries",
      countrySlug: country.slug,
      currency: country.currency,
      currencySymbol: country.currencySymbol,
      taxYear: country.taxYear,
      caveats: countryCaveats(country),
      href: `/salary/salary-after-tax/${country.slug}`,
    });
  }

  const canada = getCountryBySlug("canada");
  if (canada) {
    for (const province of canadaProvinces) {
      list.push({
        id: `ca-${province.code.toLowerCase()}`,
        kind: "ca-province",
        label: `Canada · ${province.name}`,
        shortLabel: `${province.name}, Canada`,
        group: "Canada",
        countrySlug: "canada",
        provinceCode: province.code,
        currency: canada.currency,
        currencySymbol: canada.currencySymbol,
        taxYear: province.taxYear,
        caveats:
          province.code === "QC"
            ? [
                "Quebec uses Revenu Québec 2026 rates, QPP 6.30% plus 4% QPP2, QPIP 0.430%, the 1.30% Quebec EI rate, and the 16.5% federal abatement. Provincial credits beyond the basic personal amount are not modelled.",
              ]
            : [
                "Provincial surtaxes and most credits are not modelled. Ontario's surtax in particular can add tax at higher incomes.",
              ],
        href: "/salary/salary-after-tax/canada",
      });
    }
  }

  const us = getCountryBySlug("us");
  if (us) {
    for (const state of usStateTaxes) {
      list.push({
        id: usId(state),
        kind: "us-state",
        label: `United States · ${state.name}`,
        shortLabel: state.name,
        group: "United States",
        countrySlug: "us",
        stateSlug: state.slug,
        currency: us.currency,
        currencySymbol: us.currencySymbol,
        taxYear: `${us.taxYear} federal / ${state.taxYear} state`,
        caveats: stateCaveats(state),
        href: `/salary/salary-after-tax/us/${state.slug}`,
      });
    }
    const ny = usStateTaxes.find((item) => item.slug === "new-york");
    if (us && ny) {
      list.push({
        id: "us-ny-nyc",
        kind: "us-state",
        label: "United States · New York City",
        shortLabel: "New York City",
        group: "United States",
        countrySlug: "us",
        stateSlug: "new-york",
        usLocal: "nyc",
        currency: us.currency,
        currencySymbol: us.currencySymbol,
        taxYear: `${us.taxYear} federal / ${ny.taxYear} state + NYC`,
        caveats: [
          "Adds NYC resident rates from NYS-50-T-NYC (1/26) on New York taxable income.",
        ],
        href: "/salary/salary-after-tax/us/new-york",
      });
      list.push({
        id: "us-ny-yonkers",
        kind: "us-state",
        label: "United States · Yonkers, NY",
        shortLabel: "Yonkers, NY",
        group: "United States",
        countrySlug: "us",
        stateSlug: "new-york",
        usLocal: "yonkers",
        currency: us.currency,
        currencySymbol: us.currencySymbol,
        taxYear: `${us.taxYear} federal / ${ny.taxYear} state + Yonkers`,
        caveats: [
          "Adds the Yonkers resident surcharge of 16.75% of New York State tax (NYS-50-T-Y).",
        ],
        href: "/salary/salary-after-tax/us/new-york",
      });
    }
  }

  return list;
}

export const compareLocations: CompareLocation[] = buildLocations();

const byId = new Map(compareLocations.map((location) => [location.id, location]));

export function getLocationById(id: string): CompareLocation | undefined {
  const raw = id.trim().toLowerCase();
  if (!raw) return undefined;
  const direct = byId.get(raw);
  if (direct) return direct;

  if (raw === "canada" || raw === "ca") {
    return byId.get("ca-on");
  }

  if (raw === "us-nyc" || raw === "nyc" || raw === "us-new-york-city") {
    return byId.get("us-ny-nyc");
  }
  if (raw === "us-yonkers" || raw === "yonkers") {
    return byId.get("us-ny-yonkers");
  }

  if (raw.startsWith("us-")) {
    const rest = raw.slice(3);
    const state = usStateTaxes.find(
      (item) =>
        item.slug === rest || item.abbreviation.toLowerCase() === rest
    );
    if (state) return byId.get(usId(state));
  }

  if (raw.startsWith("ca-")) {
    const code = raw.slice(3).toUpperCase();
    if (getProvinceByCode(code)) return byId.get(`ca-${code.toLowerCase()}`);
  }

  const country = getCountryBySlug(raw);
  if (country && country.slug !== "canada") return byId.get(country.slug);

  const state = getStateTaxBySlug(raw);
  if (state) return byId.get(usId(state));

  return undefined;
}

export function locationSelectGroups(): Array<{
  group: string;
  options: CompareLocation[];
}> {
  const order = ["Countries", "United States", "Canada"];
  return order
    .map((group) => ({
      group,
      options: compareLocations.filter((location) => location.group === group),
    }))
    .filter((item) => item.options.length > 0);
}
