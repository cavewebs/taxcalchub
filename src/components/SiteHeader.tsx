"use client";

import Link from "next/link";
import { useState } from "react";

const salaryCountries = [
  { name: "United States", href: "/salary/salary-after-tax/us" },
  { name: "United Kingdom", href: "/salary/salary-after-tax/uk" },
  { name: "Canada", href: "/salary/salary-after-tax/canada" },
  { name: "Australia", href: "/salary/salary-after-tax/australia" },
  { name: "Germany", href: "/salary/salary-after-tax/germany" },
  { name: "France", href: "/salary/salary-after-tax/france" },
  { name: "Brazil", href: "/salary/salary-after-tax/brazil" },
  { name: "Mexico", href: "/salary/salary-after-tax/mexico" },
  { name: "Japan", href: "/salary/salary-after-tax/japan" },
  { name: "Poland", href: "/salary/salary-after-tax/poland" },
  { name: "Switzerland", href: "/salary/salary-after-tax/switzerland" },
];

const vatCountries = [
  { name: "United Kingdom", href: "/tax/vat-rates/uk" },
  { name: "Germany", href: "/tax/vat-rates/germany" },
  { name: "France", href: "/tax/vat-rates/france" },
  { name: "Canada", href: "/tax/vat-rates/canada" },
  { name: "Australia", href: "/tax/vat-rates/australia" },
];

const usStates = [
  { name: "California", href: "/tax/sales-tax/california" },
  { name: "Texas", href: "/tax/sales-tax/texas" },
  { name: "New York", href: "/tax/sales-tax/new-york" },
  { name: "Florida", href: "/tax/sales-tax/florida" },
  { name: "Illinois", href: "/tax/sales-tax/illinois" },
];

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-block">
            <span className="text-xl font-bold text-foreground">TaxCalcBase</span>
          </Link>
          <p className="mt-0.5 text-sm text-muted-foreground hidden sm:block">Free Financial Calculators</p>

          <nav className="flex flex-wrap gap-2 sm:gap-4" role="navigation" aria-label="Main navigation">
            {/* Salary Calculators */}
            <div className="relative" onMouseEnter={() => setOpenMenu("salary")} onMouseLeave={() => setOpenMenu(null)}>
              <button
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
                aria-haspopup="true"
                aria-expanded={openMenu === "salary"}
              >
                Salary Calculators
              </button>
              {openMenu === "salary" && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-lg py-2 z-50">
                  <Link href="/salary/salary-after-tax" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    Salary After Tax (All Countries)
                  </Link>
                  <Link href="/salary/take-home-pay" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    Monthly Take-Home Pay
                  </Link>
                  <Link href="/salary/salary-to-hourly" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    Salary to Hourly
                  </Link>
                  <hr className="my-2 border-border" />
                  <p className="px-4 py-1 text-xs text-muted-foreground uppercase">Popular Countries</p>
                  {salaryCountries.slice(0, 6).map((c) => (
                    <Link key={c.href} href={c.href} className="block px-4 py-1.5 text-sm text-foreground hover:bg-accent">
                      {c.name}
                    </Link>
                  ))}
                  <Link href="/salary/salary-after-tax" className="block px-4 py-1.5 text-sm text-primary hover:underline">
                    View all 18 countries →
                  </Link>
                </div>
              )}
            </div>

            {/* Tax Calculators */}
            <div className="relative" onMouseEnter={() => setOpenMenu("tax")} onMouseLeave={() => setOpenMenu(null)}>
              <button
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
                aria-haspopup="true"
                aria-expanded={openMenu === "tax"}
              >
                Tax Calculators
              </button>
              {openMenu === "tax" && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-lg py-2 z-50">
                  <Link href="/tax/vat-calculator" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    VAT Calculator
                  </Link>
                  <Link href="/tax/vat-rates" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    VAT Rates by Country
                  </Link>
                  <Link href="/tax/sales-tax" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    US Sales Tax Calculator
                  </Link>
                  <hr className="my-2 border-border" />
                  <p className="px-4 py-1 text-xs text-muted-foreground uppercase">Popular VAT Countries</p>
                  {vatCountries.slice(0, 5).map((c) => (
                    <Link key={c.href} href={c.href} className="block px-4 py-1.5 text-sm text-foreground hover:bg-accent">
                      {c.name}
                    </Link>
                  ))}
                  <hr className="my-2 border-border" />
                  <p className="px-4 py-1 text-xs text-muted-foreground uppercase">Popular US States</p>
                  {usStates.map((s) => (
                    <Link key={s.href} href={s.href} className="block px-4 py-1.5 text-sm text-foreground hover:bg-accent">
                      {s.name}
                    </Link>
                  ))}
                  <Link href="/tax/sales-tax" className="block px-4 py-1.5 text-sm text-primary hover:underline">
                    View all 50 states + DC →
                  </Link>
                </div>
              )}
            </div>

            {/* Freelance Calculators */}
            <div className="relative" onMouseEnter={() => setOpenMenu("freelance")} onMouseLeave={() => setOpenMenu(null)}>
              <button
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
                aria-haspopup="true"
                aria-expanded={openMenu === "freelance"}
              >
                Freelance Calculators
              </button>
              {openMenu === "freelance" && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-lg py-2 z-50">
                  <Link href="/freelance/freelance-rate-calculator" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    Freelance Rate Calculator
                  </Link>
                  <Link href="/freelance/freelance-rate" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    Rates by Role
                  </Link>
                  <Link href="/freelance/day-rate-to-salary" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    Day Rate to Salary
                  </Link>
                  <Link href="/freelance/hourly-to-annual" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    Hourly to Annual
                  </Link>
                </div>
              )}
            </div>

            {/* Compare */}
            <div className="relative" onMouseEnter={() => setOpenMenu("compare")} onMouseLeave={() => setOpenMenu(null)}>
              <button
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
                aria-haspopup="true"
                aria-expanded={openMenu === "compare"}
              >
                Compare
              </button>
              {openMenu === "compare" && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-lg py-2 z-50">
                  <Link href="/compare/vat-rates" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    VAT Rates Comparison
                  </Link>
                  <Link href="/compare/us-sales-tax" className="block px-4 py-2 text-sm text-foreground hover:bg-accent">
                    US Sales Tax Comparison
                  </Link>
                </div>
              )}
            </div>

            {/* Guides */}
            <Link
              href="/salary/salary-after-tax/germany/guide"
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
            >
              Tax Guides
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
