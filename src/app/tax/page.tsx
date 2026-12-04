import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { vatRates } from "@/data/vat-rates";
import { usStates } from "@/data/us-states";
import { buildCanonical } from "@/lib/seo";
import { siteStats } from "@/lib/site-index";

export const metadata: Metadata = {
  title: "Tax Calculators – VAT and US Sales Tax",
  description:
    "Free VAT and sales tax calculators. Add or remove VAT at any rate, look up standard and reduced VAT rates for 26 countries, and calculate sales tax for 51 US states.",
  alternates: { canonical: buildCanonical("/tax") },
};

const calculators = [
  {
    href: "/tax/vat-calculator",
    title: "VAT calculator",
    description:
      "Add VAT to a net amount or extract it from a gross amount at any rate you type in.",
    note: "Any rate",
  },
  {
    href: "/tax/vat-rates",
    title: "VAT rates by country",
    description:
      "Standard and reduced VAT/GST rates for 26 countries, each linked to its own calculator.",
    note: `${siteStats.vatRates} countries`,
  },
  {
    href: "/tax/sales-tax",
    title: "US sales tax",
    description:
      "State rate plus the average local rate for all 50 states and the District of Columbia.",
    note: "50 states + DC",
  },
];

export default function TaxSiloIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Tax calculators",
    url: buildCanonical("/tax"),
    hasPart: calculators.map((calc) => ({
      "@type": "WebApplication",
      name: calc.title,
      url: buildCanonical(calc.href),
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web Browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    })),
  };

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-6 py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tax" }]} />

        <div className="max-w-[68ch]">
          <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
            Tax calculators
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[#374151]">
            VAT, GST and US sales tax, calculated in your browser. Pick a
            calculator, or jump straight to a country or state below.
          </p>
        </div>

        <section className="mt-10">
          <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Three tools
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.vatRates} VAT · {siteStats.states} states
            </span>
          </div>
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {calculators.map((calc) => (
              <li key={calc.href} className="border-b border-[#e5e5e5]">
                <Link
                  href={calc.href}
                  className="group block py-4 transition-[padding] duration-150 hover:pl-1.5"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-[17px] font-medium text-ink transition-colors group-hover:text-primary">
                      {calc.title}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                      {calc.note}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#374151]">
                    {calc.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              VAT rates by country
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.vatRates} rates
            </span>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {vatRates.map((country) => (
              <li key={country.slug} className="border-b border-[#e5e5e5]">
                <Link
                  href={`/tax/vat-rates/${country.slug}`}
                  className="group flex items-baseline justify-between gap-3 py-2.5 transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                >
                  <span className="text-[15px] text-ink transition-colors group-hover:text-primary">
                    {country.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
                    {country.standardRate}% · {country.taxYear}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              US sales tax by state
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.states} jurisdictions
            </span>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {usStates.map((state) => (
              <li key={state.slug} className="border-b border-[#e5e5e5]">
                <Link
                  href={`/tax/sales-tax/${state.slug}`}
                  className="group flex items-baseline justify-between gap-3 py-2.5 transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                >
                  <span className="text-[15px] text-ink transition-colors group-hover:text-primary">
                    {state.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
                    {state.combinedRate}%
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-hairline pt-4 text-sm">
          <Link href="/compare/vat-rates" className="text-primary hover:underline">
            Compare VAT rates →
          </Link>
          <Link href="/compare/us-sales-tax" className="text-primary hover:underline">
            Compare US sales tax →
          </Link>
          <Link href="/guides#vat" className="text-primary hover:underline">
            Read the VAT guides →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
