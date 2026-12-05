import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AdPlaceholder from "@/components/AdPlaceholder";
import Plate from "@/components/Plate";
import { countries } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { freelanceRoles } from "@/data/freelance-roles";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { calculators, comparisons, formatUpdateDate, latestUpdate, siteStats } from "@/lib/site-index";

const homeTitle = "TaxCalcBase – Free Salary, Tax and Freelance Calculators";
const homeDescription =
  "Calculate take-home pay, VAT, US sales tax and freelance rates instantly. 17 countries, 26 VAT rates and 50 states, with the source and tax year on every result.";

export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description: homeDescription,
    path: "/",
  }),
  title: { absolute: homeTitle },
};

const startHere = [
  { label: "Salary after tax", href: "/salary/salary-after-tax", note: `${siteStats.countries} countries` },
  { label: "VAT calculator", href: "/tax/vat-calculator", note: "Add or remove" },
  { label: "US sales tax", href: "/tax/sales-tax", note: `${siteStats.states} states` },
  { label: "Freelance rate", href: "/freelance/freelance-rate-calculator", note: "Set your rate" },
  { label: "All tax guides", href: "/guides", note: `${siteStats.guides} guides` },
];

function LinkChips({
  items,
  limit,
  allHref,
  allLabel,
}: {
  items: { name: string; href: string; note?: string }[];
  limit?: number;
  allHref: string;
  allLabel: string;
}) {
  const shown = typeof limit === "number" ? items.slice(0, limit) : items;

  return (
    <>
      <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
        {shown.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group inline-flex items-baseline gap-1.5 border-b border-transparent py-0.5 text-[13px] text-ink transition-colors duration-150 hover:border-[#d4d4d4] hover:text-primary"
            >
              {item.name}
              {item.note && (
                <span className="font-mono text-[10px] text-muted-foreground tnum">{item.note}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={allHref}
        className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.08em] text-primary transition-colors hover:text-primary-hover"
      >
        {allLabel} →
      </Link>
    </>
  );
}

export default function HomePage() {
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TaxCalcBase",
    url: `${SITE_URL}/`,
    description:
      "Free client-side salary, VAT, sales tax and freelance rate calculators.",
  };

  return (
    <>
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />

        <section className="border-b border-hairline">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-16">
            <div className="max-w-[46ch]">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                Free · No sign-up · Runs in your browser
              </p>
              <h1 className="mt-4 text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink sm:text-[52px]">
                Know what you actually take home.
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-[#374151]">
                Salary after tax, VAT, sales tax and freelance rates for{" "}
                {siteStats.countries} countries and 50 US states. Type a number,
                read the answer, then check the tax year and source underneath
                it.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/salary/salary-after-tax"
                  className="inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-hover"
                  style={{ borderRadius: 4 }}
                >
                  Calculate take-home pay
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="#calculators"
                  className="inline-flex items-center gap-2 border border-[#d4d4d4] bg-card px-4 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:border-primary hover:text-primary"
                  style={{ borderRadius: 4 }}
                >
                  Browse {siteStats.calculators} calculators
                </Link>
              </div>

              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
                Rates reviewed {formatUpdateDate(latestUpdate)} · nothing is
                uploaded
              </p>
            </div>

            <Plate label="Start here" meta={`${siteStats.calculators} tools`}>
              <ul>
                {startHere.map((item) => (
                  <li key={item.href} className="border-b border-[#e5e5e5] last:border-0">
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-4 py-2.5 transition-[padding] duration-150 hover:pl-1.5"
                    >
                      <span className="text-[15px] font-medium text-ink transition-colors group-hover:text-primary">
                        {item.label}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Plate>
          </div>
        </section>

        <section id="calculators" className="mx-auto max-w-[1200px] px-6 py-12 lg:py-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              All calculators
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {String(siteStats.calculators).padStart(2, "0")} tools · {siteStats.countries} countries ·{" "}
              {siteStats.vatRates} VAT rates
            </p>
          </div>

          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-3">
            {["Salary", "Tax", "Freelance"].map((group) => (
              <div key={group}>
                <p className="mb-2 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-primary" aria-hidden="true" />
                  {group}
                </p>
                <ul className="border-t border-[#e5e5e5]">
                  {calculators
                    .filter((calc) => calc.group === group)
                    .map((calc) => (
                      <li key={calc.href} className="border-b border-[#e5e5e5]">
                        <Link
                          href={calc.href}
                          className="group flex items-start justify-between gap-3 py-3 transition-[padding] duration-150 hover:pl-1.5"
                        >
                          <span>
                            <span className="block text-[15px] text-ink transition-colors group-hover:text-primary">
                              {calc.title}
                            </span>
                            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                              {calc.note}
                            </span>
                          </span>
                          <span
                            className="mt-1 shrink-0 text-muted-foreground transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-primary"
                            aria-hidden="true"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-hairline bg-[#f5f4f6]">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 md:grid-cols-3">
            <div>
              <h2 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Salary by country
              </h2>
              <LinkChips
                items={countries.map((country) => ({
                  name: country.name,
                  href: `/salary/salary-after-tax/${country.slug}`,
                  note: country.currency,
                }))}
                limit={10}
                allHref="/salary/salary-after-tax"
                allLabel={`All ${siteStats.countries} countries`}
              />
            </div>
            <div>
              <h2 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                VAT by country
              </h2>
              <LinkChips
                items={vatRates.map((country) => ({
                  name: country.name,
                  href: `/tax/vat-rates/${country.slug}`,
                  note: `${country.standardRate}%`,
                }))}
                limit={10}
                allHref="/tax/vat-rates"
                allLabel={`All ${siteStats.vatRates} VAT rates`}
              />
            </div>
            <div>
              <h2 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Freelance by role
              </h2>
              <LinkChips
                items={freelanceRoles.map((role) => ({
                  name: role.name,
                  href: `/freelance/freelance-rate/${role.slug}`,
                  note: `$${role.avgHourlyRate}`,
                }))}
                limit={10}
                allHref="/freelance/freelance-rate"
                allLabel={`All ${siteStats.roles} roles`}
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 py-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
                Compare before you decide
              </h2>
              <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-[#374151]">
                Sortable tables put every rate side by side, so you can see where
                a move or an invoice changes the number.
              </p>
              <ul className="mt-4 border-t border-[#e5e5e5]">
                {comparisons.map((comparison) => (
                  <li key={comparison.href} className="border-b border-[#e5e5e5]">
                    <Link
                      href={comparison.href}
                      className="group flex items-baseline justify-between gap-3 py-3 text-[15px] text-ink transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                    >
                      {comparison.title}
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                        {comparison.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
                Read the rule behind the number
              </h2>
              <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-[#374151]">
                Each country has a guide covering brackets, allowances and social
                security, with the same sources the calculator uses.
              </p>
              <ul className="mt-4 border-t border-[#e5e5e5]">
                {[
                  { name: "United States income tax", href: "/salary/salary-after-tax/us/guide" },
                  { name: "United Kingdom income tax", href: "/salary/salary-after-tax/uk/guide" },
                  { name: "Germany VAT", href: "/tax/vat-rates/germany/guide" },
                  { name: `All ${siteStats.guides} guides`, href: "/guides" },
                ].map((guide) => (
                  <li key={guide.href} className="border-b border-[#e5e5e5]">
                    <Link
                      href={guide.href}
                      className="group flex items-baseline justify-between gap-3 py-3 text-[15px] text-ink transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                    >
                      {guide.name}
                      <span
                        className="text-muted-foreground transition-colors group-hover:text-primary"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <AdPlaceholder slot="below-calculator" className="mt-12" />

          <section className="mx-auto mt-12 max-w-[68ch]">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              Why these numbers are worth trusting
            </h2>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#374151]">
              <p>
                Every calculator runs in your browser against a published rate
                file. Nothing you type is stored or transmitted, and there is no
                account to create. The result is immediate even on a slow
                connection.
              </p>
              <p>
                Rates are checked against the tax authority for each country or
                state, and the tax year, last-updated date and source links sit
                beside the result. Where a model is simplified — for example, no
                state income tax in the US figure — the page says so.
              </p>
              <p>
                These are estimates for planning, not tax, financial or legal
                advice. Confirm anything you file with the relevant authority.
              </p>
            </div>
          </section>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
