import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdPlaceholder from "@/components/AdPlaceholder";
import SiloLinks from "@/components/SiloLinks";
import { ComparisonTable } from "@/components/comparison/ComparisonTable";
import { countries } from "@/data/countries";
import { usStateTaxes } from "@/data/us-state-tax";
import { vatRates } from "@/data/vat-rates";
import { freelanceRoles } from "@/data/freelance-roles";
import { formatCurrency, formatPercent } from "@/lib/formatting";
import { buildCanonical, buildBreadcrumbList } from "@/lib/seo";

// Country options for comparison (all countries with tax data)
const countryOptions = countries
  .filter((c) => c.taxBrackets && c.personalAllowance !== undefined)
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((c) => ({
    value: c.slug,
    label: c.name,
    currency: c.currency,
    currencySymbol: c.currencySymbol,
  }));

// US state options for comparison (states with wage tax)
const usWageStates = usStateTaxes.filter((s) => s.taxesWages);
// Build options showing state name and wage tax status
const usStateOptions = usWageStates
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((s) => ({
    value: s.slug,
    label: `${s.name} (wage tax${s.taxesWages ? "" : " off"})`,
  }));

// Sample salary amount
const sampleGross = 50000;

function getMarginalBracket(countrySlug: string, taxableIncome: number): string {
  if (countrySlug === "uk") {
    if (taxableIncome <= 50270) return "Basic (20%)";
    if (taxableIncome <= 125140) return "Higher (40%)";
    return "Additional (45%)";
  }
  if (countrySlug === "us") {
    if (taxableIncome <= 11925) return "10%";
    if (taxableIncome <= 48475) return "12%";
    if (taxableIncome <= 103350) return "22%";
    if (taxableIncome <= 197300) return "24%";
    if (taxableIncome <= 250525) return "32%";
    if (taxableIncome <= 626350) return "35%";
    return "37%";
  }
  if (countrySlug === "france") {
    if (taxableIncome <= 11497) return "0%";
    if (taxableIncome <= 29315) return "11%";
    if (taxableIncome <= 83823) return "30%";
    if (taxableIncome <= 180294) return "41%";
    return "45%";
  }
  return "—";
}

function calculateSimplifiedTax(
  gross: number,
  country: typeof countries[number],
  stateCode?: string
) {
  const allowance = country.personalAllowance ?? 0;
  const taxable = Math.max(0, gross - allowance);

  let tax = 0;
  let remaining = taxable;
  const brackets = country.taxBrackets || [];

  for (const bracket of brackets) {
    if (remaining <= 0) break;
    const bracketAmount = Math.min(remaining, (bracket.max ?? Infinity) - bracket.min);
    tax += bracketAmount * bracket.rate;
    remaining -= bracketAmount;
  }

  let stateTax = 0;
  let stateName = "";
  if (stateCode) {
    const state = usStateTaxes.find((s) => s.slug === stateCode);
    if (state && state.taxesWages) {
      const stateTaxable = Math.max(0, gross - (state.deduction ?? 0));
      stateTax = stateTaxable * 0.05;
      stateName = state.name;
    }
  }

  const totalTax = tax + stateTax;
  const net = gross - totalTax;
  const effectiveRate = gross > 0 ? (totalTax / gross) * 100 : 0;

  return {
    gross,
    taxable,
    tax,
    stateTax,
    net,
    effectiveRate: Math.round(effectiveRate * 10) / 10,
    marginalBracket: getMarginalBracket(country.slug, taxable),
    stateName,
  };
}

function buildComparisonRow(
  country: typeof countries[number],
  stateCode?: string
) {
  const result = calculateSimplifiedTax(sampleGross, country, stateCode);
  const vatInfo = vatRates.find((v) => v.slug === country.slug);

  return {
    country: country.name,
    countrySlug: country.slug,
    currency: country.currency,
    currencySymbol: country.currencySymbol,
    gross: sampleGross,
    taxable: result.taxable,
    tax: result.tax,
    stateTax: result.stateTax,
    net: result.net,
    effectiveRate: result.effectiveRate,
    marginalBracket: result.marginalBracket,
    vatStandardRate: vatInfo ? vatInfo.standardRate : 0,
    vatReducedRates: vatInfo ? vatInfo.reducedRates : [],
    stateName: result.stateName,
  };
}

// Build comparison data for UK, US, France + first 3 US states
const comparisonData = [
  ...["uk", "us", "france"].map((slug) => buildComparisonRow(countries.find((c) => c.slug === slug)!)),
  ...usWageStates.slice(0, 3).map((s) => buildComparisonRow(countries.find((c) => c.slug === "us")!, s.slug)),
];

// Build table columns
const columns = [
  {
    key: "country",
    header: "Country/State",
    sortable: true,
    align: "left" as const,
  },
  {
    key: "gross",
    header: "Gross",
    sortable: true,
    align: "right" as const,
    className: "text-right",
  },
  {
    key: "tax",
    header: "Tax",
    sortable: true,
    align: "right" as const,
    className: "text-right",
  },
  {
    key: "stateTax",
    header: "State Tax",
    sortable: true,
    align: "right" as const,
    className: "text-right",
  },
  {
    key: "net",
    header: "Take-Home",
    sortable: true,
    align: "right" as const,
    className: "text-right",
  },
  {
    key: "effectiveRate",
    header: "Effective Rate",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "marginalBracket",
    header: "Marginal Bracket",
    sortable: true,
    align: "left" as const,
  },
  {
    key: "vatStandardRate",
    header: "VAT Standard",
    sortable: true,
    align: "center" as const,
  },
];

export const metadata: Metadata = {
  title: "Salary Comparison – Compare Take-Home Pay Across Countries & States | TaxCalcBase",
  description: "Compare net salary, tax brackets, VAT rates across multiple countries and US states. Current 2026 tax rates.",
  alternates: {
    canonical: "/compare/salary/",
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Compare", href: "/compare" },
  { label: "Salary Comparison", href: "/compare/salary" },
];
const breadcrumbSchema = buildBreadcrumbList(breadcrumbItems);
const canonicalPath = "/compare/salary";

export default function SalaryComparisonPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-4 py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              canonicalUrl: buildCanonical(canonicalPath),
            }),
          }}
        />
        <Breadcrumbs items={breadcrumbItems} />

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Salary Comparison
          </h1>
          <p className="text-muted-foreground">
            Compare net salary, tax brackets, VAT rates across multiple countries
            and US states. Current 2026 tax rates.
          </p>
        </div>

        {/* Comparison table */}
        {comparisonData.length > 0 && (
          <div className="overflow-x-auto rounded border border-border">
            <ComparisonTable
              data={comparisonData}
              columns={columns}
              caption={
                "Sample: $50,000 gross annual salary (2026 rates). Tax calculations are simplified estimates for comparison purposes. " +
                "VAT rates shown are standard rates for 2026. State tax applies only to US states with wage income tax."
              }
            />
          </div>
        )}

        {/* Freelance earnings comparison */}
        {freelanceRoles.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-foreground mb-3">
              Freelance Earnings Comparison
            </h2>
            <p className="text-muted-foreground mb-4">
              Compare typical freelance role earnings after tax across different countries:
            </p>
            <div className="grid grid-cols-2 gap-4">
              {freelanceRoles.slice(0, 4).map((role) => (
                <div
                  key={role.slug}
                  className="rounded border border-border p-4 hover:bg-muted/50 transition-colors"
                >
                  <h3 className="font-medium text-foreground mb-1">
                    {role.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {role.description}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    Typical rate: ${role.avgHourlyRate}/hr (${role.avgDayRate}/day)
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <SiloLinks currentPath="/compare/salary" />
      </main>
      <SiteFooter />
    </>
  );
}