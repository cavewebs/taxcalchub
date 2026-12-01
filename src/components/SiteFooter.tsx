import Link from "next/link";

export default function SiteFooter() {
  const year = new Date().getFullYear();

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

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-7">
          {/* Salary Calculators */}
          <nav aria-label="Salary Calculators">
            <h3 className="font-semibold text-foreground mb-4">Salary Calculators</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/salary/salary-after-tax" className="hover:text-foreground transition-colors">Salary After Tax</Link></li>
              <li><Link href="/salary/take-home-pay" className="hover:text-foreground transition-colors">Monthly Take-Home Pay</Link></li>
              <li><Link href="/salary/salary-to-hourly" className="hover:text-foreground transition-colors">Salary to Hourly</Link></li>
            </ul>
          </nav>

          {/* Tax Calculators */}
          <nav aria-label="Tax Calculators">
            <h3 className="font-semibold text-foreground mb-4">Tax Calculators</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/tax/vat-calculator" className="hover:text-foreground transition-colors">VAT Calculator</Link></li>
              <li><Link href="/tax/vat-rates" className="hover:text-foreground transition-colors">VAT Rates by Country</Link></li>
              <li><Link href="/tax/sales-tax" className="hover:text-foreground transition-colors">US Sales Tax Calculator</Link></li>
            </ul>
          </nav>

          {/* Freelance Calculators */}
          <nav aria-label="Freelance Calculators">
            <h3 className="font-semibold text-foreground mb-4">Freelance Calculators</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/freelance/freelance-rate-calculator" className="hover:text-foreground transition-colors">Freelance Rate Calculator</Link></li>
              <li><Link href="/freelance/freelance-rate" className="hover:text-foreground transition-colors">Rates by Role</Link></li>
              <li><Link href="/freelance/day-rate-to-salary" className="hover:text-foreground transition-colors">Day Rate to Salary</Link></li>
              <li><Link href="/freelance/hourly-to-annual" className="hover:text-foreground transition-colors">Hourly to Annual</Link></li>
            </ul>
          </nav>

          {/* Popular Countries/States */}
          <nav aria-label="Popular Countries">
            <h3 className="font-semibold text-foreground mb-4">Popular Countries</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {salaryCountries.slice(0, 6).map((c) => (
                <li key={c.href}><Link href={c.href} className="hover:text-foreground transition-colors">{c.name}</Link></li>
              ))}
              <li><Link href="/salary/salary-after-tax" className="text-primary hover:underline">All 18 countries →</Link></li>
            </ul>
          </nav>

          {/* VAT Countries */}
          <nav aria-label="VAT Countries">
            <h3 className="font-semibold text-foreground mb-4">VAT Countries</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {vatCountries.map((c) => (
                <li key={c.href}><Link href={c.href} className="hover:text-foreground transition-colors">{c.name}</Link></li>
              ))}
              <li><Link href="/tax/vat-rates" className="text-primary hover:underline">All 26 countries →</Link></li>
            </ul>
          </nav>

          {/* US States */}
          <nav aria-label="US States">
            <h3 className="font-semibold text-foreground mb-4">US States</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {usStates.map((s) => (
                <li key={s.href}><Link href={s.href} className="hover:text-foreground transition-colors">{s.name}</Link></li>
              ))}
              <li><Link href="/tax/sales-tax" className="text-primary hover:underline">All 50 states + DC →</Link></li>
            </ul>
          </nav>

          {/* Compare & Guides */}
          <nav aria-label="Compare & Guides">
            <h3 className="font-semibold text-foreground mb-4">Compare & Guides</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/compare/vat-rates" className="hover:text-foreground transition-colors">VAT Rates Comparison</Link></li>
              <li><Link href="/compare/us-sales-tax" className="hover:text-foreground transition-colors">US Sales Tax Comparison</Link></li>
              <li><Link href="/salary/salary-after-tax/germany/guide" className="hover:text-foreground transition-colors">Tax Guides</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col items-center gap-2 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>&copy; {year} TaxCalcBase. All rights reserved.</p>
          <nav className="flex gap-4" aria-label="Legal">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
