import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { formatUpdateDate, latestUpdate, siteStats } from "@/lib/site-index";

export const metadata: Metadata = pageMetadata({
  title: "About and sources",
  description:
    "How TaxCalcBase calculates salary, VAT and sales tax: published tax-authority figures, in-browser math, and how often rates are reviewed.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

        <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
          About TaxCalcBase
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-[#374151]">
          TaxCalcBase is a set of free salary, VAT, US sales tax and freelance
          calculators. Every result is calculated in the visitor&apos;s browser
          against a published rate file. Nothing you type is sent to a server,
          and there is no account to create.
        </p>

        <section className="mt-10 space-y-4 text-[15px] leading-relaxed text-[#374151]">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">
            How the numbers are built
          </h2>
          <p>
            Each country and US state page names the tax year, the date the
            figures were last checked, and the official source. Income-tax
            models currently cover {siteStats.countries} countries. VAT and GST
            cover {siteStats.vatRates} countries. US sales tax covers{" "}
            {siteStats.states} jurisdictions.
          </p>
          <p>
            The salary model is a single filer with the standard personal
            allowance or deduction. It does not add pension contributions,
            student-loan repayments, Scottish income tax, itemized deductions,
            or most local income taxes. Where a model is simplified, the page
            lists the assumptions under &ldquo;Model notes&rdquo;.
          </p>
          <p>
            Worked examples on country pages are generated from the same
            calculator that visitors use, so the sample copy cannot drift from
            the engine.
          </p>
        </section>

        <section className="mt-10 space-y-4 text-[15px] leading-relaxed text-[#374151]">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">
            Sources
          </h2>
          <p>
            Rates are taken from the tax authority that publishes them, not from
            secondary blogs. Country pages link the specific document used. The
            authorities that appear most often are:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>HMRC / GOV.UK for UK income tax and National Insurance</li>
            <li>IRS and the Social Security Administration for US federal tax and FICA</li>
            <li>CRA (T4127) and Revenu Québec for Canadian federal and provincial tax</li>
            <li>ATO for Australian resident rates</li>
            <li>BMF / §32a EStG and Deutsche Rentenversicherung for Germany</li>
            <li>Service-Public and URSSAF for France</li>
            <li>Revenue Ireland, Belastingdienst, AEAT, Agenzia delle Entrate and other national sites for the remaining countries</li>
          </ul>
          <p>
            US state income-tax brackets currently follow Tax Foundation 2025
            tables, labelled as such, until each state&apos;s 2026 statute is
            checked individually.
          </p>
        </section>

        <section className="mt-10 space-y-4 text-[15px] leading-relaxed text-[#374151]">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">
            How often rates are reviewed
          </h2>
          <p>
            Income-tax, VAT and sales-tax files are checked against the
            published source when a new tax year starts, and again if an
            authority issues an in-year change. The most recent check across
            those files is {formatUpdateDate(latestUpdate)}. Each page still
            shows its own last-updated date, so an older state file is not
            hidden by a newer federal one.
          </p>
          <p>
            These are estimates for planning, not tax, financial or legal
            advice. Confirm anything you file with the relevant authority or a
            qualified adviser.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-hairline pt-4 text-sm">
          <Link href="/salary/salary-after-tax" className="text-primary hover:underline">
            Salary after tax →
          </Link>
          <Link href="/guides" className="text-primary hover:underline">
            Tax guides →
          </Link>
          <Link href="/privacy" className="text-primary hover:underline">
            Privacy →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
