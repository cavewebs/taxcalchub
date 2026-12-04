import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { countries } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { buildCanonical } from "@/lib/seo";
import { siteStats } from "@/lib/site-index";

export const metadata: Metadata = {
  title: "Tax Guides by Country – Salary, VAT and Sales Tax",
  description:
    "Plain-language guides to income tax, social security and VAT by country. Each guide explains the brackets, allowances and sources behind the calculator.",
  alternates: { canonical: buildCanonical("/guides") },
};

function GuideList({
  items,
}: {
  items: { name: string; href: string; note: string; meta: string }[];
}) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.href} className="border-b border-[#e5e5e5]">
          <Link
            href={item.href}
            className="group flex items-baseline justify-between gap-3 py-3 transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
          >
            <span className="text-[15px] text-ink transition-colors group-hover:text-primary">
              {item.name}
            </span>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
              {item.note} · {item.meta}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function GuidesPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Tax guides by country",
    url: buildCanonical("/guides"),
    hasPart: [
      ...countries.map((country) => ({
        "@type": "Article",
        name: `${country.name} income tax guide`,
        url: buildCanonical(`/salary/salary-after-tax/${country.slug}/guide`),
      })),
      ...vatRates.map((country) => ({
        "@type": "Article",
        name: `${country.name} VAT guide`,
        url: buildCanonical(`/tax/vat-rates/${country.slug}/guide`),
      })),
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-6 py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />

        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />

        <div className="max-w-[68ch]">
          <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
            Tax guides
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[#374151]">
            {siteStats.guides} plain-language guides to the rules the
            calculators apply: brackets, allowances, social security and VAT.
            Every guide links back to its official sources and repeats the tax
            year the numbers belong to.
          </p>
        </div>

        <section id="salary" className="mt-12">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              Income tax and salary guides
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.salaryGuides} guides
            </span>
          </div>
          <p className="mb-5 max-w-[68ch] text-sm leading-relaxed text-[#374151]">
            How each country taxes salary, which allowances apply, and what comes
            out before your pay lands. Pair each guide with the{" "}
            <Link href="/salary/salary-after-tax" className="text-primary hover:underline">
              salary after tax calculator
            </Link>
            .
          </p>
          <GuideList
            items={countries.map((country) => ({
              name: country.name,
              href: `/salary/salary-after-tax/${country.slug}/guide`,
              note: country.taxYear,
              meta: country.currency,
            }))}
          />
        </section>

        <section id="vat" className="mt-14">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              VAT and GST guides
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.vatGuides} guides
            </span>
          </div>
          <p className="mb-5 max-w-[68ch] text-sm leading-relaxed text-[#374151]">
            Standard and reduced rates, what they apply to, and how to add or
            remove VAT on an invoice. Pair each guide with the{" "}
            <Link href="/tax/vat-calculator" className="text-primary hover:underline">
              VAT calculator
            </Link>
            .
          </p>
          <GuideList
            items={vatRates.map((country) => ({
              name: country.name,
              href: `/tax/vat-rates/${country.slug}/guide`,
              note: `${country.standardRate}%`,
              meta: country.currency,
            }))}
          />
        </section>

        <section className="mt-14 border-t border-hairline pt-6">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            Keep going
          </h2>
          <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <Link href="/compare/vat-rates" className="text-primary hover:underline">
              Compare VAT rates →
            </Link>
            <Link href="/compare/us-sales-tax" className="text-primary hover:underline">
              Compare US sales tax →
            </Link>
            <Link href="/freelance/freelance-rate" className="text-primary hover:underline">
              Freelance rates by role →
            </Link>
            <Link href="/tax/vat-rates" className="text-primary hover:underline">
              All VAT rates →
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
