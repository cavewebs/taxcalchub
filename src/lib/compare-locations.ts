import { countries, getCountryBySlug, type Country } from "@/data/countries";
import { canadaProvinces, getProvinceByCode } from "@/data/canada-provinces";
import { getStateTaxBySlug, usStateTaxes, type UsStateTax } from "@/data/us-state-tax";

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
        "Germany's progressive formula is approximated by zone. The employee social-insurance rate uses the 2.9% average Zusatzbeitrag, not a specific Krankenkasse."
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
      notes.push("Surcharge on income above ₹50 lakh is not modelled.");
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
    `State wage tax uses ${state.taxYear} Tax Foundation tables, not a fully verified 2026 statute.`,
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
                "Quebec tax rates and the $18,952 basic personal amount are from Revenu Québec. Employee social contributions still use federal CPP and EI, not QPP 6.30% or QPIP 0.430%. The 16.5% Quebec abatement of federal tax is not modelled.",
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
