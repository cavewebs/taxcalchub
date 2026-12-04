import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdPlaceholder from "@/components/AdPlaceholder";
import SiloLinks from "@/components/SiloLinks";
import { ComparisonTable } from "@/components/comparison/ComparisonTable";
import { USMap } from "@/components/comparison/USMap";
import { usStates } from "@/data/us-states";
import { formatPercent } from "@/lib/formatting";
import { buildCanonical, buildBreadcrumbList } from "@/lib/seo";

export const metadata: Metadata = {
  title: "US Sales Tax Comparison – All 50 States + DC | TaxCalcBase",
  description: "Compare state, local, and combined sales tax rates across all 50 US states and DC. Interactive map and sortable table with official source links.",
  alternates: {
    canonical: "/compare/us-sales-tax/",
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Compare", href: "/compare" },
  { label: "US Sales Tax", href: "/compare/us-sales-tax" },
];
const breadcrumbSchema = buildBreadcrumbList(breadcrumbItems);
const canonicalPath = "/compare/us-sales-tax";

const noTaxStates = usStates.filter((s) => s.stateTaxRate === 0 && s.avgLocalRate === 0);

// Transform usStates data for the table
const tableData = usStates.map((item) => ({
  name: item.name,
  abbreviation: item.abbreviation,
  stateTaxRate: formatPercent(item.stateTaxRate),
  avgLocalRate: formatPercent(item.avgLocalRate),
  combinedRate: formatPercent(item.combinedRate),
  taxYear: item.taxYear,
  slug: item.slug,
}));

const columns = [
  {
    key: "name",
    header: "State",
    sortable: true,
  },
  {
    key: "abbreviation",
    header: "Abbr",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "stateTaxRate",
    header: "State Rate",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "avgLocalRate",
    header: "Avg Local Rate",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "combinedRate",
    header: "Combined Rate",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "taxYear",
    header: "Tax Year",
    sortable: true,
    align: "center" as const,
  },
];

export default function USSalesTaxComparisonPage() {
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

        <h1 className="text-3xl font-bold text-foreground mb-4">
          US Sales Tax Comparison
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Compare state, average local, and combined sales tax rates across all 50 states and DC.
          {noTaxStates.length > 0 && (
            <> {noTaxStates.length} state{noTaxStates.length > 1 ? "s" : ""} ({noTaxStates.map((s) => s.name).join(", ")}) have no state-level sales tax.</>
          )}
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Sales Tax Rates by State
          </h2>
          <div className="mb-4">
            <USMap />
          </div>
          <ComparisonTable
            data={tableData}
            columns={columns}
            defaultSortKey="combinedRate"
            defaultSortDirection="desc"
            filterable
            filterPlaceholder="Filter by state name..."
            caption="US state sales tax rates comparison table"
          />
        </section>

        <AdPlaceholder slot="mid-content" className="mt-8" />

        <section className="mt-8 prose max-w-none">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Understanding US Sales Tax
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The United States does not have a federal sales tax. Instead, each state sets its own
            sales tax rate, and most states allow local jurisdictions (cities, counties, special
            districts) to add their own taxes on top. This creates a complex patchwork of rates
            that can vary significantly even within a single state.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The <strong>State Rate</strong> is the base rate set by the state government.
            The <strong>Avg Local Rate</strong> represents the population-weighted average of all
            local sales taxes within the state. The <strong>Combined Rate</strong> is the sum of
            both, representing the typical total sales tax a consumer would pay.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            <strong>States with no state sales tax:</strong> Alaska, Delaware, Montana, New Hampshire,
            and Oregon. Note that Alaska and Montana allow local sales taxes, so some localities
            in these states may still charge sales tax.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            For detailed information on exemptions, filing requirements, and local rates for a
            specific state, visit the individual state pages linked in the table above, or use our
            <Link href="/tax/sales-tax" className="text-primary hover:underline">Sales Tax Calculator</Link>.
          </p>
        </section>

        <SiloLinks silo="tax" currentPath="/compare/us-sales-tax" />
      </main>
      <SiteFooter />
    </>
  );
}