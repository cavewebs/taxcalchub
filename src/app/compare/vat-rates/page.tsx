import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdPlaceholder from "@/components/AdPlaceholder";
import SiloLinks from "@/components/SiloLinks";
import { ComparisonTable } from "@/components/comparison/ComparisonTable";
import { vatRates } from "@/data/vat-rates";
import { formatPercent } from "@/lib/formatting";
import { buildCanonical, buildBreadcrumbList } from "@/lib/seo";

export const metadata: Metadata = {
  title: "VAT Rates Comparison – All Countries | TaxCalcBase",
  description: "Compare standard and reduced VAT/GST rates across 26+ countries with 2026 tax rates. Sortable table with currency and official source links.",
  alternates: {
    canonical: "/compare/vat-rates/",
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Compare", href: "/compare" },
  { label: "VAT Rates", href: "/compare/vat-rates" },
];
const breadcrumbSchema = buildBreadcrumbList(breadcrumbItems);
const canonicalPath = "/compare/vat-rates";

// Transform vatRates data for the table
const tableData = vatRates.map((item) => ({
  name: item.name,
  standardRate: formatPercent(item.standardRate),
  reducedRates: item.reducedRates.length > 0
    ? item.reducedRates.map((r) => formatPercent(r)).join(", ")
    : "—",
  currency: `${item.currency} (${item.currencySymbol})`,
  taxYear: item.taxYear,
  lastUpdated: item.lastUpdated,
  slug: item.slug, // for linking
}));

const columns = [
  {
    key: "name",
    header: "Country",
    sortable: true,
  },
  {
    key: "standardRate",
    header: "Standard Rate",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "reducedRates",
    header: "Reduced Rates",
    sortable: false,
    align: "center" as const,
  },
  {
    key: "currency",
    header: "Currency",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "taxYear",
    header: "Tax Year",
    sortable: true,
    align: "center" as const,
  },
  {
    key: "lastUpdated",
    header: "Last Updated",
    sortable: true,
    align: "center" as const,
  },
];

export default function VATRatesComparisonPage() {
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
          VAT Rates Comparison
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Compare standard and reduced VAT/GST rates across {vatRates.length} countries.
          Click column headers to sort. Data sourced from national tax authorities.
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            VAT Rates by Country
          </h2>
          <ComparisonTable
            data={tableData}
            columns={columns}
            defaultSortKey="standardRate"
            defaultSortDirection="desc"
            filterable
            filterPlaceholder="Filter by country name..."
            caption="VAT/GST rates comparison table"
          />
        </section>

        <AdPlaceholder slot="mid-content" className="mt-8" />

        <section className="mt-8 prose max-w-none">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Understanding VAT Rates
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Value Added Tax (VAT) — known as Goods and Services Tax (GST) in some countries — is a
            consumption tax applied at each stage of the supply chain. The standard rate applies to
            most goods and services, while reduced rates are typically used for essential items like
            food, medicine, books, and public transportation.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            This table shows the standard rate and any reduced rates for each country. Note that
            some countries (like Denmark) have no reduced rates, while others (like France and Italy)
            have multiple reduced tiers. Rates are sourced from official national tax authority
            publications and are current as of the &ldquo;Last Updated&rdquo; date shown.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            For detailed calculations including adding or removing VAT from prices, visit the
            individual country pages linked in the table above, or use our
            <a href="/tax/vat-calculator" className="text-primary hover:underline">VAT Calculator</a>.
          </p>
        </section>

        <SiloLinks silo="tax" currentPath="/compare/vat-rates" />
      </main>
      <SiteFooter />
    </>
  );
}