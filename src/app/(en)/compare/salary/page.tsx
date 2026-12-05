import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import SiloLinks from "@/components/SiloLinks";
import TakeHomeCompare from "@/components/compare/TakeHomeCompare";
import { COMPARE_PAIRS, comparePairLabel } from "@/data/compare-pairs";
import { FX_DATE_LABEL, FX_SOURCE_LABEL } from "@/data/fx-rates";
import { pageMetadata } from "@/lib/seo";
import { COMPARE_QUERY_DEFAULTS, compareHref } from "@/lib/take-home-compare";

export const metadata: Metadata = pageMetadata({
  title: "Compare Take-Home Pay 2026",
  description:
    "Compare net salary after tax across US states and countries. Enter a gross salary, add locations, and share the URL. Figures use the same 2026 tax engines as the country calculators.",
  path: "/compare/salary",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Compare", href: "/compare" },
  { label: "Take-home pay" },
];

const faqs = [
  {
    question: "How does the take-home comparison work?",
    answer:
      "You enter one gross annual salary and a display currency. Each location converts that amount into local currency, runs the same salary-after-tax engine as the country and US state calculators, then converts net pay back so you can line the results up.",
  },
  {
    question: "Can I mix US states and countries?",
    answer:
      "Yes. Start in Alabama and add New York, DC, Germany, or any other supported location. Remove a location with the button on its chip.",
  },
  {
    question: "Is this a cost-of-living comparison?",
    answer:
      "No. Only income tax, state or provincial wage tax where modelled, and employee social contributions. Rent, childcare, and health insurance premiums are not included.",
  },
  {
    question: "Where do the exchange rates come from?",
    answer: `The table is ${FX_SOURCE_LABEL} for ${FX_DATE_LABEL}, stored in the site. Amounts convert through the euro. They are not live market quotes.`,
  },
  {
    question: "Does New York include New York City tax?",
    answer:
      "The New York row is New York State only. Add New York City or Yonkers as a comparison location, or pick NYC / Yonkers on the New York salary page.",
  },
];

export default function SalaryComparisonPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="mb-8 max-w-[68ch]">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-foreground">
            Compare take-home pay
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            Enter a salary, pick a starting location, then add US states
            (including DC) and countries. The default is $80,000 from Alabama to
            New York and DC. Tax only, not cost of living.
          </p>
        </div>

        <TakeHomeCompare initialQuery={COMPARE_QUERY_DEFAULTS} />

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
            Ready-made comparisons
          </h2>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            Indexable snapshots for common moves. Each page uses the same engine
            and can be customised.
          </p>
          <ul className="mt-4 border-t border-[#e5e5e5]">
            {COMPARE_PAIRS.map((pair) => (
              <li key={pair.slug} className="border-b border-[#e5e5e5]">
                <Link
                  href={`/compare/salary/${pair.slug}`}
                  className="group flex items-baseline justify-between gap-3 py-3 transition-[padding] duration-150 hover:pl-1.5"
                >
                  <span>
                    <span className="block text-[15px] font-medium text-ink group-hover:text-primary">
                      {comparePairLabel(pair)}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                      {pair.query.salary.toLocaleString("en-GB")} {pair.query.currency}
                    </span>
                  </span>
                  <span className="text-muted-foreground" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            <Link
              href={compareHref(COMPARE_QUERY_DEFAULTS)}
              className="text-primary hover:underline"
            >
              Open the default Alabama / New York / DC comparison
            </Link>
          </p>
        </section>

        <FAQSection faqs={faqs} />
        <SiloLinks silo="salary" currentPath="/compare/salary" />
      </main>
      <SiteFooter />
    </>
  );
}
