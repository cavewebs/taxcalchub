import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { freelanceRoles } from "@/data/freelance-roles";
import { formatCurrency } from "@/lib/formatting";
import { buildCanonical } from "@/lib/seo";
import { siteStats } from "@/lib/site-index";

export const metadata: Metadata = {
  title: "Freelance Calculators – Rates, Day Rates and Annual Income",
  description:
    "Free freelance calculators to set an hourly rate, convert a day rate to salary and turn an hourly wage into annual income. Built for freelancers and contractors.",
  alternates: { canonical: buildCanonical("/freelance") },
};

const calculators = [
  {
    href: "/freelance/freelance-rate-calculator",
    title: "Freelance rate",
    description:
      "The hourly and day rate you need to hit a target income, after billable hours, weeks off and overhead.",
    note: "Set your rate",
  },
  {
    href: "/freelance/day-rate-to-salary",
    title: "Day rate to salary",
    description:
      "Turn a contractor day rate into an annual, monthly and weekly equivalent you can compare with a job offer.",
    note: "Annualise",
  },
  {
    href: "/freelance/hourly-to-annual",
    title: "Hourly to annual",
    description:
      "Translate an hourly wage into a full-year figure, with monthly, weekly and daily breakdowns.",
    note: "Annualise",
  },
];

export default function FreelancePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Freelance calculators",
    url: buildCanonical("/freelance"),
    hasPart: calculators.map((calc) => ({
      "@type": "WebApplication",
      name: calc.title,
      url: buildCanonical(calc.href),
      applicationCategory: "BusinessApplication",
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
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Freelance" }]} />

        <div className="max-w-[68ch]">
          <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
            Freelance calculators
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[#374151]">
            Set a rate that covers your costs, or turn a rate you have been
            offered into a salary you can compare. All in your browser, no
            sign-up.
          </p>
        </div>

        <section className="mt-10">
          <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Three tools
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.roles} benchmark roles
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
              Benchmark rates by role
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
              {siteStats.roles} roles · USD
            </span>
          </div>
          <p className="mb-4 max-w-[68ch] text-sm leading-relaxed text-[#374151]">
            Average hourly benchmarks, with a calculator pre-filled for each
            role. Benchmarks are a starting point, not a quote.
          </p>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {freelanceRoles.map((role) => (
              <li key={role.slug} className="border-b border-[#e5e5e5]">
                <Link
                  href={`/freelance/freelance-rate/${role.slug}`}
                  className="group flex items-baseline justify-between gap-3 py-2.5 transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                >
                  <span className="text-[15px] text-ink transition-colors group-hover:text-primary">
                    {role.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
                    {formatCurrency(role.avgHourlyRate)}/hr
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-hairline pt-4 text-sm">
          <Link href="/freelance/freelance-rate-calculator" className="text-primary hover:underline">
            Open the rate calculator →
          </Link>
          <Link href="/salary/salary-after-tax" className="text-primary hover:underline">
            What would that salary take home? →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
