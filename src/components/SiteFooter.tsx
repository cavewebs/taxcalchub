import Link from "next/link";
import { earliestUpdate, formatUpdateDate, latestUpdate, siteStats } from "@/lib/site-index";

const plates = [
  {
    label: "Salary",
    count: `3 tools · ${siteStats.countries} countries`,
    links: [
      { name: "Salary after tax", href: "/salary/salary-after-tax" },
      { name: "Take-home pay", href: "/salary/take-home-pay" },
      { name: "Salary to hourly", href: "/salary/salary-to-hourly" },
    ],
    all: { name: "All salary calculators", href: "/salary" },
  },
  {
    label: "Tax",
    count: `3 tools · ${siteStats.vatRates} VAT · ${siteStats.states} states`,
    links: [
      { name: "VAT calculator", href: "/tax/vat-calculator" },
      { name: "VAT rates by country", href: "/tax/vat-rates" },
      { name: "US sales tax", href: "/tax/sales-tax" },
    ],
    all: { name: "All tax calculators", href: "/tax" },
  },
  {
    label: "Freelance",
    count: `3 tools · ${siteStats.roles} roles`,
    links: [
      { name: "Freelance rate calculator", href: "/freelance/freelance-rate-calculator" },
      { name: "Rates by role", href: "/freelance/freelance-rate" },
      { name: "Day rate to salary", href: "/freelance/day-rate-to-salary" },
      { name: "Hourly to annual", href: "/freelance/hourly-to-annual" },
    ],
    all: { name: "All freelance calculators", href: "/freelance" },
  },
  {
    label: "Reference",
    count: `${siteStats.guides} guides · 3 tables`,
    links: [
      { name: "Take-home comparison", href: "/compare/salary" },
      { name: "VAT rates comparison", href: "/compare/vat-rates" },
      { name: "US sales tax comparison", href: "/compare/us-sales-tax" },
      { name: "Salary tax guides", href: "/guides" },
    ],
    all: { name: "All guides", href: "/guides" },
  },
];

const tokens = [
  { label: "Salary after tax", href: "/salary/salary-after-tax" },
  { label: "Take-home pay", href: "/salary/take-home-pay" },
  { label: "VAT calculator", href: "/tax/vat-calculator" },
  { label: "US sales tax", href: "/tax/sales-tax" },
  { label: "Freelance rate", href: "/freelance/freelance-rate-calculator" },
  { label: "United States", href: "/salary/salary-after-tax/us" },
  { label: "United Kingdom", href: "/salary/salary-after-tax/uk" },
  { label: "Canada", href: "/salary/salary-after-tax/canada" },
  { label: "Australia", href: "/salary/salary-after-tax/australia" },
  { label: "Germany", href: "/salary/salary-after-tax/germany" },
  { label: "UK VAT", href: "/tax/vat-rates/uk" },
  { label: "California", href: "/tax/sales-tax/california" },
  { label: "Texas", href: "/tax/sales-tax/texas" },
  { label: "New York", href: "/tax/sales-tax/new-york" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-footer">
      {/* Registration marks: footer plate only */}
      <div className="pointer-events-none absolute inset-x-4 inset-y-2 hidden lg:block" aria-hidden="true">
        <span className="absolute left-0 top-0 h-4 w-4 rounded-tl-[8px] border border-hairline" />
        <span className="absolute bottom-0 right-0 h-4 w-4 rounded-br-[8px] border border-hairline" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 py-12">
        <div className="mb-10 flex flex-wrap items-start justify-between gap-8 border-b border-hairline pb-8">
          <div className="max-w-[46ch]">
            <p
              className="text-[28px] font-semibold leading-none tracking-[-0.02em] text-footer-ink"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              TaxCalcBase
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.05em] text-[#374151]">
              Free financial calculators. Calculated in your browser, never sent
              to a server.
            </p>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#374151]">
              Rates reviewed {formatUpdateDate(latestUpdate)} · earliest source{" "}
              {formatUpdateDate(earliestUpdate)}. Check your tax authority before you
              file.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#374151]">
                Data coverage
              </p>
              <p className="mt-1 font-mono text-[11px] text-footer-ink tnum">
                {siteStats.countries} countries · {siteStats.vatRates} VAT ·{" "}
                {siteStats.states} jurisdictions
              </p>
            </div>
            <div
              className="relative flex h-12 w-12 shrink-0 items-center justify-center"
              aria-hidden="true"
            >
              <span className="stamp-spin absolute inset-0 rounded-full border-2 border-dashed border-[#5a5ec0]" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.05em] text-[#5a5ec0]">
                TCB
              </span>
            </div>
          </div>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {plates.map((plate) => (
            <article
              key={plate.label}
              className="relative border border-[#e5e5e5] bg-white p-5"
              style={{ borderRadius: 4 }}
            >
              <span className="pointer-events-none absolute inset-0" aria-hidden="true">
                <span className="absolute -left-px -top-px h-2 w-2 rounded-tl-[2px] border border-hairline" />
                <span className="absolute -right-px -top-px h-2 w-2 rounded-tr-[2px] border border-hairline" />
                <span className="absolute -bottom-px -left-px h-2 w-2 rounded-bl-[2px] border border-hairline" />
                <span className="absolute -bottom-px -right-px h-2 w-2 rounded-br-[2px] border border-hairline" />
              </span>

              <header className="mb-3 flex items-baseline justify-between gap-2 border-b border-hairline pb-2">
                <h2 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-footer-ink">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#5a5ec0]" aria-hidden="true" />
                  {plate.label}
                </h2>
                <span className="font-mono text-[10px] text-[#374151] tnum">{plate.count}</span>
              </header>

              <ul className="space-y-1">
                {plate.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-0.5 text-[13px] text-footer-ink transition-[color,padding] duration-150 hover:pl-1.5 hover:text-[#5a5ec0]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={plate.all.href}
                className="mt-3 block border-t border-hairline pt-2 font-mono text-[11px] font-semibold text-[#5a5ec0] transition-colors duration-150 hover:text-footer-ink"
              >
                {plate.all.name} →
              </Link>
            </article>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-hairline py-4 font-mono text-[11px]">
          {[
            ["Countries", siteStats.countries],
            ["VAT rates", siteStats.vatRates],
            ["States & DC", siteStats.states],
            ["Freelance roles", siteStats.roles],
            ["Guides", siteStats.guides],
          ].map(([label, value]) => (
            <span key={label} className="flex items-center gap-2">
              <span className="h-[5px] w-[5px] rounded-full bg-[#5a5ec0]" aria-hidden="true" />
              <span className="font-medium text-footer-ink">{label}:</span>
              <span className="text-[#374151] tnum">{value}</span>
            </span>
          ))}
        </div>

        <nav aria-label="Quick links" className="flex flex-wrap gap-2">
          {tokens.map((token) => (
            <Link
              key={token.href}
              href={token.href}
              className="rounded-full border border-[#e5e5e5] bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-footer-ink transition-colors duration-150 hover:border-[#5a5ec0] hover:text-[#5a5ec0]"
            >
              {token.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#374151]">
            TaxCalcBase © {year}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#6b7280]">
              Estimates, not tax advice
            </span>
            <nav className="flex gap-6" aria-label="Legal">
              <Link
                href="/about"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#4b5563] transition-colors hover:text-footer-ink"
              >
                About
              </Link>
              <Link
                href="/privacy"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#4b5563] transition-colors hover:text-footer-ink"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#4b5563] transition-colors hover:text-footer-ink"
              >
                Terms
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
