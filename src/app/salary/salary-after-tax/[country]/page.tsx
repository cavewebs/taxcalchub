import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdPlaceholder from "@/components/AdPlaceholder";
import FAQSection from "@/components/FAQSection";
import SiloLinks from "@/components/SiloLinks";
import SalaryAfterTaxCalculator from "@/components/calculators/SalaryAfterTaxCalculator";
import { countries } from "@/data/countries";
import { usStateTaxes } from "@/data/us-state-tax";
import { isSafeUrl, formatCurrency } from "@/lib/formatting";
import { buildCanonical, buildBreadcrumbList } from "@/lib/seo";

// Country name mapping for comparison section
const countryNames: Record<string, string> = {
  uk: "United Kingdom",
  us: "United States",
  france: "France",
};

function getCountryName(slug: string): string {
  return countryNames[slug] || slug;
}

interface PageProps {
  params: Promise<{ country: string }>;
}

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country: slug } = await params;
  const country = countries.find((c) => c.slug === slug);
  if (!country) return {};

  const canonicalPath = `/salary/salary-after-tax/${country.slug}`;

  return {
    title: `Salary After Tax Calculator \u2013 ${country.name}`,
    description: `Calculate your salary after tax in ${country.name}. See your net take-home pay in ${country.currency} after income tax and ${country.socialSecurityLabel} deductions.`,
    alternates: {
      canonical: buildCanonical(canonicalPath),
    },
  };
}

export default async function CountrySalaryAfterTaxPage({ params }: PageProps) {
  const { country: slug } = await params;
  const country = countries.find((c) => c.slug === slug);

  if (!country) {
    notFound();
  }

  const hasFlatAllowance = country.personalAllowance > 0;
  const allowanceDescription = (() => {
    if (hasFlatAllowance) {
      return `a personal allowance of ${country.currencySymbol}${country.personalAllowance.toLocaleString()}`;
    }
    if (country.allowanceRule?.type === "percentage") {
      const rule = country.allowanceRule;
      return `a ${Math.round(rule.rate * 100)}% professional-expense deduction, capped at ${country.currencySymbol}${rule.cap.toLocaleString()}`;
    }
    if (country.salaryDeduction) {
      return "a salary-income deduction before the basic exemption";
    }
    return null;
  })();
  const hasAllowance = allowanceDescription !== null;

  const faqs = [
    {
      question: `How is income tax calculated in ${country.name}?`,
      answer: hasAllowance
        ? `Income tax in ${country.name} is calculated using a progressive bracket system. Your taxable income (after ${allowanceDescription}) is divided into brackets, each taxed at a different marginal rate. The calculator above applies ${country.name}'s official tax brackets to determine your total income tax liability.`
        : `Income tax in ${country.name} is calculated using a progressive bracket system. Your income is divided into brackets, each taxed at a different marginal rate. The calculator above applies ${country.name}'s official tax brackets to determine your total income tax liability.`,
    },
    ...(hasAllowance
      ? [
          {
            question: `What allowance or deduction applies in ${country.name}?`,
            answer: `This calculator applies ${allowanceDescription}. Income above that threshold is subject to tax at the applicable marginal rates.`,
          },
        ]
      : []),
    {
      question: `What are the ${country.socialSecurityLabel} contributions in ${country.name}?`,
      answer: `${country.socialSecurityLabel} contributions in ${country.name} are calculated using official thresholds and rates that may vary at different income levels. These contributions fund public programs such as pensions, healthcare, and unemployment insurance. The calculator above applies the correct bracket-based rates to determine your total ${country.socialSecurityLabel} liability.`,
    },
    {
      question: `How much will I take home on a ${country.currencySymbol}50,000 salary in ${country.name}?`,
      answer: `Use the calculator above to see an exact breakdown. Enter ${country.currencySymbol}50,000 as your annual salary, and the calculator will apply ${country.name}'s income tax brackets and ${country.socialSecurityLabel} contributions to show your net take-home pay, total deductions, and tax rate.`,
    },
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Salary", href: "/salary" },
    { label: "Salary After Tax", href: "/salary/salary-after-tax" },
    { label: country.name },
  ];
  const breadcrumbSchema = buildBreadcrumbList(breadcrumbItems);
  const canonicalPath = `/salary/salary-after-tax/${country.slug}`;

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-4xl px-6 py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              canonicalUrl: buildCanonical(canonicalPath),
            }),
          }}
        />
        <Breadcrumbs items={breadcrumbItems} />

        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          Salary After Tax Calculator &ndash; {country.name}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Calculate your net take-home pay in {country.name} after income tax
          and {country.socialSecurityLabel} deductions. Enter your gross annual salary in{" "}
          {country.currency} to see a full breakdown.
        </p>

        <div className="mt-8">
          <SalaryAfterTaxCalculator defaultCountrySlug={country.slug} />
        </div>

        <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
          <h3 className="text-sm font-semibold text-foreground">Tax band breakdown (sample: £50,000 gross)</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong>Tax-free allowance:</strong> {allowanceDescription}{'. '}{country.slug === 'uk' && 'Basic rate (20%): £12,571–£50,270. Higher rate (40%): £50,271–£125,140.'}{'. '}{country.slug === 'us' && '10%: $0–$11,925. 12%: $11,925–$48,475. 22%: $48,475–$103,350.'}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong>Estimated tax at sample income:</strong> {formatCurrency(50000 * 0.2, country.currency, 0)} (approximate, based on basic rate only). <strong>Estimated net:</strong> {formatCurrency(50000 - 50000 * 0.2, country.currency, 0)} (very approximate).
          </p>
        </section>

        <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
          <h3 className="text-sm font-semibold text-foreground">Compare with other countries</h3>
          <p className="text-xs text-muted-foreground mb-3 uppercase tracking-[0.08em]">Marginal tax rates & allowances for £50,000 gross</p>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="font-medium text-foreground">{getCountryName('uk')}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">Tax-free: £12,570</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">Marginal: 40%</p>
            </div>
            <div>
              <p className="font-medium text-foreground">{getCountryName('us')}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">Tax-free: $11,925</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">Marginal: 22%</p>
            </div>
            <div>
              <p className="font-medium text-foreground">{getCountryName('france')}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">Tax-free: €11,497</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">Marginal: 30%</p>
            </div>
          </div>
        </section>

        {country.slug === "us" && (
          <section className="mt-8">
            <div className="flex items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
              <h2 className="text-lg font-semibold text-foreground">
                Choose your state
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                {usStateTaxes.length} jurisdictions
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Nine states levy no tax on wages. The other forty-one and the
              District of Columbia add state income tax on top of the federal
              figure.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-4">
              {usStateTaxes.map((state) => (
                <Link
                  key={state.slug}
                  href={`/salary/salary-after-tax/us/${state.slug}`}
                  className="border-b border-[#e5e5e5] py-1.5 text-sm text-ink transition-colors hover:text-primary"
                >
                  {state.name}
                  {!state.taxesWages && (
                    <span className="ml-1 font-mono text-[9px] uppercase tracking-[0.06em] text-muted-foreground">
                      0%
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        <AdPlaceholder slot="below-calculator" className="mt-8" />

        <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-6">
          <h3 className="text-sm font-semibold text-foreground">Data sources and freshness</h3>
          <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-muted-foreground">Tax Year</dt>
              <dd className="font-medium text-foreground">{country.taxYear}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Last Updated</dt>
              <dd className="font-medium text-foreground">{country.lastUpdated}</dd>
            </div>
          </dl>
          {country.sources.length > 0 && (
            <div className="mt-4">
              <dt className="text-sm font-medium text-muted-foreground">Sources</dt>
              <ul className="mt-2 space-y-1 text-sm">
                {country.sources
                  .filter((source) => isSafeUrl(source.url))
                  .map((source, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {source.label}
                      </a>
                      <span className="text-muted-foreground">(retrieved {source.retrieved})</span>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </section>

        {country.modelNotes && country.modelNotes.length > 0 && (
          <section className="mt-8 border-t border-hairline pt-5">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Model notes and assumptions
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {country.modelNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10 space-y-4 text-foreground leading-relaxed">
          <h2 className="text-2xl font-semibold">
            Understanding Your Take-Home Pay in {country.name}
          </h2>
          <p>
            Working in {country.name} means your gross salary is subject to the
            country&apos;s income tax system and {country.socialSecurityLabel} contributions
            before it reaches your bank account. {country.name} uses a
            progressive income tax structure where higher portions of your
            earnings are taxed at increased rates. Understanding these
            deductions is the first step toward effective financial planning and
            accurate budgeting.
          </p>
          <p>
            {hasAllowance ? (
              <>
                {country.name} applies {allowanceDescription}, so income below
                that threshold is not subject to income tax. Beyond it, your
                earnings are taxed according to the country&apos;s official tax
                brackets.
              </>
            ) : (
              <>
                {country.name} applies its progressive tax brackets directly to
                your income, with a tax-free threshold built into the rate
                structure.
              </>
            )}
            {" "}In addition, {country.socialSecurityLabel}
            {" "}contributions are deducted from your gross salary based on
            official thresholds and rates to fund public services such as
            pensions and healthcare.
          </p>
          <p>
            When evaluating a job offer or planning household finances in{" "}
            {country.name}, always base your budget on your net salary rather
            than your gross figure. The difference between gross and net can be
            substantial, especially at higher income levels where marginal tax
            rates increase. This calculator gives you an instant and transparent
            view of your salary after tax in {country.currency}, including
            income tax, {country.socialSecurityLabel}, and your effective tax rate.
          </p>
        </section>

        <AdPlaceholder slot="mid-content" className="mt-8" />

        <FAQSection faqs={faqs} />

        <SiloLinks silo="salary" currentPath="/salary/salary-after-tax" />
      </main>
      <SiteFooter />
    </>
  );
}
