import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import SiloLinks from "@/components/SiloLinks";
import { ComparisonTable } from "@/components/comparison/ComparisonTable";
import { countries } from "@/data/countries";
import { usStateTaxes } from "@/data/us-state-tax";
import { vatRates } from "@/data/vat-rates";
import { freelanceRoles } from "@/data/freelance-roles";
import { pageMetadata } from "@/lib/seo";
import { calculateSalaryBreakdown } from "@/lib/salary";

const usWageStates = usStateTaxes.filter((s) => s.taxesWages);

// Sample salary amount
const sampleGross = 50000;

function buildComparisonRow(
  country: typeof countries[number],
  stateCode?: string
) {
  const result = calculateSalaryBreakdown(country, sampleGross, {
    stateCode,
  });
  const vatInfo = vatRates.find((v) => v.slug === country.slug);
  const incomeTax = result.federalTax ?? result.incomeTax - (result.stateTax ?? 0);

  return {
    country: result.stateName ? `${country.name} · ${result.stateName}` : country.name,
    countrySlug: country.slug,
    currency: country.currency,
    currencySymbol: country.currencySymbol,
    gross: sampleGross,
    taxable: result.taxable,
    tax: incomeTax,
    stateTax: result.stateTax ?? 0,
    net: result.net,
    effectiveRate: Math.round(result.effectiveRate * 10) / 10,
    marginalBracket: result.taxBracketLabel ?? "—",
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

export const metadata: Metadata = pageMetadata({
  title: "Salary Comparison 2026",
  description:
    "Compare net salary after tax across countries and US states at a $50,000 sample. Figures come from the same 2026 calculator used on each country page.",
  path: "/compare/salary",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Compare", href: "/compare" },
  { label: "Salary Comparison" },
];

export default function SalaryComparisonPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-4 py-8">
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
                "Sample: 50,000 units of each country's currency, using the same salary engine as the country pages. " +
                "VAT rates shown are standard rates. State tax uses 2025 single-filer tables where the state taxes wages."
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