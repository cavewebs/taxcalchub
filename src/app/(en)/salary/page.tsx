import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { countries } from "@/data/countries";
import { pageMetadata, buildCanonical } from "@/lib/seo";
import { siteStats } from "@/lib/site-index";

export const metadata: Metadata = pageMetadata({
  title: "Salary Calculators 2026",
  description:
    "Free salary calculators for take-home pay, monthly pay and hourly rates. Income tax and social security models for 17 countries, with the source and tax year on every result.",
  path: "/salary",
});

const calculators = [
  {
    href: "/salary/salary-after-tax",
    title: "Salary after tax",
    description:
      "Net pay after income tax and social security, with the full deduction breakdown and a by-period table.",
    note: `${siteStats.countries} countries`,
  },
  {
    href: "/salary/take-home-pay",
    title: "Take-home pay",
    description:
      "The same tax model split into annual, monthly, bi-weekly, weekly and hourly amounts.",
    note: "Every pay period",
  },
  {
    href: "/salary/salary-to-hourly",
    title: "Salary to hourly",
    description:
      "Convert an annual salary to an hourly, daily, weekly and monthly rate using your real hours.",
    note: "Rate converter",
  },
];

export default function SalaryIndexPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Salary calculators",
    url: buildCanonical("/salary"),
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
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Salary" }]} />

        <div className="max-w-[68ch]">
          <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
            Salary calculators
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[#374151]">
            Work out what a salary actually pays. Each calculator runs in your
            browser against a published rate file, and shows the tax year and
            source beside the result.
          </p>
        </div>

        <section className="mt-10">
          <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Three tools
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.countries} countries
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
              Salary after tax by country
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.countries} tax models
            </span>
          </div>
          <p className="mb-4 max-w-[68ch] text-sm leading-relaxed text-[#374151]">
            Each page uses that country&apos;s brackets, personal allowance and
            social security rules, and links to the official source.
          </p>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <li key={country.slug} className="border-b border-[#e5e5e5]">
                <Link
                  href={`/salary/salary-after-tax/${country.slug}`}
                  className="group flex items-baseline justify-between gap-3 py-2.5 transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                >
                  <span className="text-[15px] text-ink transition-colors group-hover:text-primary">
                    {country.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
                    {country.currency} · {country.taxYear}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-hairline pt-4 text-sm">
          <Link href="/salary/salary-after-tax" className="text-primary hover:underline">
            Open the salary calculator →
          </Link>
          <Link href="/compare/salary" className="text-primary hover:underline">
            Compare take-home across locations →
          </Link>
          <Link href="/guides" className="text-primary hover:underline">
            Read the income tax guides →
          </Link>
          <Link href="/freelance" className="text-primary hover:underline">
            Freelance calculators →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
