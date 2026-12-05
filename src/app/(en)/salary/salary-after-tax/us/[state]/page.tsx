import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import SiloLinks from "@/components/SiloLinks";
import SalaryAfterTaxCalculator from "@/components/calculators/SalaryAfterTaxCalculator";
import { getCountryBySlug } from "@/data/countries";
import { getStateTaxBySlug, usStateTaxes } from "@/data/us-state-tax";
import { pageMetadata } from "@/lib/seo";
import { isSafeUrl } from "@/lib/formatting";

interface PageProps {
  params: Promise<{ state: string }>;
}

export function generateStaticParams() {
  return usStateTaxes.map((state) => ({ state: state.slug }));
}

function rateLabel(rate: number): string {
  const percent = rate * 100;
  return `${Number.isInteger(percent) ? percent : percent.toFixed(2)}%`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getStateTaxBySlug(stateSlug);
  if (!state) return {};

  const taxLine = state.taxesWages
    ? `federal income tax, ${state.name} state income tax and FICA`
    : `federal income tax and FICA (${state.name} has no wage income tax)`;
  return pageMetadata({
    title: `${state.name} Salary After Tax 2026`,
    description: `Calculate take-home pay in ${state.name} after ${taxLine}. Federal 2026 brackets, ${state.taxYear} state rates, monthly, weekly and hourly net pay.`,
    path: `/salary/salary-after-tax/us/${state.slug}`,
  });
}

export default async function StateSalaryPage({ params }: PageProps) {
  const { state: stateSlug } = await params;
  const country = getCountryBySlug("us");
  const state = getStateTaxBySlug(stateSlug);

  if (!country || !state) {
    notFound();
  }

  const federalDeduction = country.personalAllowance;
  const socialSecurityCap = country.socialSecurityBrackets[0]?.max ?? 184500;
  const noTaxStates = usStateTaxes.filter((item) => !item.taxesWages);
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Salary", href: "/salary" },
    { label: "Salary After Tax", href: "/salary/salary-after-tax" },
    { label: "United States", href: "/salary/salary-after-tax/us" },
    { label: state.name },
  ];

  const faqs = [
    {
      question: `How is ${state.name} state income tax calculated?`,
      answer: state.taxesWages
        ? `${state.name} applies ${state.brackets.length} bracket${state.brackets.length === 1 ? "" : "s"} to state taxable income. This calculator subtracts the ${state.deduction > 0 ? `$${state.deduction.toLocaleString("en-US")} standard deduction or exemption` : "applicable deductions"} and then applies the ${state.taxYear} single-filer rates from ${rateLabel(state.brackets[0]?.rate ?? 0)} to ${rateLabel(state.brackets[state.brackets.length - 1]?.rate ?? 0)}.`
        : `${state.name} does not tax wage income, so only federal income tax and FICA are deducted.`,
    },
    {
      question: `What is the take-home pay on a $100,000 salary in ${state.name}?`,
      answer: `Enter $100,000 in the calculator above. It applies the ${country.taxYear} federal brackets, the $${federalDeduction.toLocaleString("en-US")} federal standard deduction, FICA, and ${state.taxesWages ? `${state.name}'s ${state.taxYear} state brackets` : "no state wage tax"} to show annual, monthly, weekly and hourly net pay.`,
    },
    {
      question: `Does ${state.name} have local income taxes?`,
      answer: state.note
        ? state.note
        : `No local income tax is included in this estimate. If your city or county charges one, your take-home pay will be lower than shown.`,
    },
    {
      question: "Why does the state figure differ from my payslip?",
      answer:
        "Payroll withholding uses your W-4 elections, pre-tax benefits such as a 401(k) or health insurance, and any credits or deductions you claim. This calculator models a single filer with the standard deduction, so treat the result as a planning estimate, not a withholding instruction.",
    },
    {
      question: "Which states have no income tax on wages?",
      answer: `${noTaxStates.map((item) => item.name).join(", ")}. Washington taxes capital gains above a threshold but not wages.`,
    },
  ];

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-4xl px-6 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          {state.name} Salary After Tax Calculator 2026
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Take-home pay in {state.name} after federal income tax,{" "}
          {state.taxesWages ? `${state.name} state income tax` : "no state wage tax"} and
          FICA. Enter a gross salary to see the full breakdown by month, week and hour.
        </p>

        <div className="mt-8">
          <SalaryAfterTaxCalculator
            defaultCountrySlug="us"
            defaultStateSlug={state.slug}
          />
        </div>

        <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-6">
          <h2 className="text-sm font-semibold text-foreground">
            {state.name} income tax at a glance
          </h2>
          <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Federal tax year</dt>
              <dd className="font-medium text-foreground">{country.taxYear}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">State tax year</dt>
              <dd className="font-medium text-foreground">{state.taxYear}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Filing status</dt>
              <dd className="font-medium text-foreground">Single</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">State wage tax</dt>
              <dd className="font-medium text-foreground">
                {state.taxesWages ? "Yes" : "None"}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">State deduction used</dt>
              <dd className="font-medium text-foreground">
                ${state.deduction.toLocaleString("en-US")}
              </dd>
            </div>
          </dl>

          {state.taxesWages && (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border-b border-[#d4d4d4] py-2 text-left font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                      Marginal rate
                    </th>
                    <th className="border-b border-[#d4d4d4] py-2 text-right font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                      Taxable income from
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {state.brackets.map((bracket) => (
                    <tr key={`${bracket.min}-${bracket.rate}`}>
                      <td className="border-b border-[#e5e5e5] py-2 tabular-nums">
                        {rateLabel(bracket.rate)}
                      </td>
                      <td className="border-b border-[#e5e5e5] py-2 text-right tabular-nums">
                        {bracket.max === null
                          ? `$${bracket.min.toLocaleString("en-US")}+`
                          : `$${bracket.min.toLocaleString("en-US")} – $${bracket.max.toLocaleString("en-US")}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {state.note && (
            <p className="mt-4 border-l-2 border-primary pl-3 text-sm leading-relaxed text-muted-foreground">
              {state.note}
            </p>
          )}

          <div className="mt-5 border-t border-hairline pt-4">
            <h3 className="text-sm font-semibold text-foreground">Sources</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {[...country.sources, ...state.sources]
                .filter((source) => isSafeUrl(source.url))
                .map((source, index) => (
                  <li key={`${source.url}-${index}`}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {source.label}
                    </a>
                    <span className="text-muted-foreground"> (retrieved {source.retrieved})</span>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed text-foreground">
          <h2 className="text-2xl font-semibold">
            How {state.name} fits with federal tax
          </h2>
          <p>
            A US salary is taxed twice: once by the federal government and once by the
            state, if the state taxes wages. Federal tax uses the {country.taxYear}{" "}
            single-filer brackets and the ${federalDeduction.toLocaleString("en-US")}{" "}
            standard deduction (IRS Rev. Proc. 2025-32). FICA adds 6.2% Social Security
            up to ${socialSecurityCap.toLocaleString("en-US")}, 1.45% Medicare, and 0.9%
            Additional Medicare above $200,000.{" "}
            {state.taxesWages
              ? `${state.name} then applies its own ${state.taxYear} brackets to state taxable income, after its own standard deduction or exemption. 2026 state brackets were not fully verified for this update, so the state line still uses the ${state.taxYear} Tax Foundation figures.`
              : `${state.name} does not add a state wage tax, so the federal figures are the whole income-tax picture.`}
          </p>
          <p>
            State rules are not identical to federal rules. Deductions, exemptions and
            bracket thresholds differ, and some states offer credits that this
            single-filer model does not capture. That is why the state line in the
            breakdown can move independently of the federal line.
          </p>
          {state.note && <p>{state.note}</p>}
          <p>
            Compare with{" "}
            <Link href="/salary/salary-after-tax/us" className="text-primary hover:underline">
              all US states
            </Link>{" "}
            or check the{" "}
            <Link href="/tax/sales-tax" className="text-primary hover:underline">
              sales tax calculator
            </Link>{" "}
            for the other tax that changes at the state line.
          </p>
        </section>

        <FAQSection faqs={faqs} />
        <SiloLinks silo="salary" currentPath="/salary/salary-after-tax" />
      </main>
      <SiteFooter />
    </>
  );
}
