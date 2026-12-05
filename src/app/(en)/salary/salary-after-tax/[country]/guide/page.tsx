import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AdPlaceholder from "@/components/AdPlaceholder";
import SiloLinks from "@/components/SiloLinks";
import { GuideContent } from "@/components/GuideContent";
import { countries, getCountryBySlug } from "@/data/countries";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

interface GuidePageProps {
  params: Promise<{ country: string }>;
}

export async function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { country: slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return {};

  return pageMetadata({
    title: `${country.name} Income Tax Guide ${country.taxYear}`,
    description: `Income tax in ${country.name} for ${country.taxYear}: brackets, deductions, filing deadlines and sources used by the calculator.`,
    path: `/salary/salary-after-tax/${slug}/guide`,
  });
}

const guideContent: Record<string, {
  sections: Array<{ id: string; title: string; content: React.ReactNode }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ label: string; href: string }>;
}> = {
  germany: {
    sections: [
      {
        id: "overview",
        title: "Overview of the German Tax System",
        content: (
          <>
            <p>
              Germany uses a progressive income tax system with rates ranging from 0% to 45%.
              The tax year follows the calendar year (January 1 to December 31).
              All residents are taxed on their worldwide income, while non-residents are
              taxed only on German-source income.
            </p>
            <p>
              The <strong>Grundfreibetrag</strong> (basic personal allowance) for 2026 is €12,348
              for single taxpayers and €24,696 for married couples filing jointly. Income up to
              this amount is tax-free.
            </p>
          </>
        ),
      },
      {
        id: "tax-brackets",
        title: "2026 Income Tax Brackets",
        content: (
          <>
            <p>Taxable income for single filers under § 32a EStG 2026:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>€0 – €12,348: 0% (Grundfreibetrag)</li>
              <li>€12,349 – €17,799: 14% (start of progressive zone 1)</li>
              <li>€17,800 – €69,878: 14% – 42% (progressive zone 2)</li>
              <li>€69,879 – €277,825: 42% (flat rate)</li>
              <li>Over €277,825: 45% (top rate with &ldquo;Reichensteuer&rdquo; surcharge)</li>
            </ul>
            <p>
              The rates in zones 1 and 2 follow a mathematical formula rather than fixed steps,
              meaning the marginal rate increases smoothly with income.
            </p>
          </>
        ),
      },
      {
        id: "social-security",
        title: "Social Security Contributions (Sozialversicherung)",
        content: (
          <>
            <p>Employees and employers split contributions roughly equally:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Health insurance: ~14.6% + supplemental (split 50/50)</li>
              <li>Pension insurance: 18.6% (split 50/50)</li>
              <li>Unemployment insurance: 2.6% (split 50/50)</li>
              <li>Long-term care insurance: 3.4% (split 50/50, higher for childless over 23)</li>
            </ul>
            <p>Contribution ceilings apply: €69,750/year for health/long-term care, €101,400 for pension/unemployment (2026 Beitragsbemessungsgrenze).</p>
          </>
        ),
      },
      {
        id: "deductions",
        title: "Key Deductions & Allowances",
        content: (
          <>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Werbungskosten</strong> (work-related expenses): €1,230 standard deduction (no receipts needed), or actual costs if higher</li>
              <li><strong>Sonderausgaben</strong> (special expenses): Charitable donations, church tax, health/long-term care insurance premiums</li>
              <li><strong>Außergewöhnliche Belastungen</strong> (extraordinary burdens): Medical costs, disability expenses above a threshold</li>
              <li><strong>Child allowance</strong> (Kinderfreibetrag): €6,384 per child (2025) plus €2,928 for care/education</li>
            </ul>
          </>
        ),
      },
      {
        id: "filing",
        title: "Filing Requirements & Deadlines",
        content: (
          <>
            <p>Tax returns (Einkommensteuererklärung) are due by <strong>July 31</strong> of the following year.</p>
            <p>Extended deadline with tax advisor: February 28 of the second following year.</p>
            <p>Mandatory filing if: multiple employers, other income {" >"} €410, divorce with maintenance payments, or tax class combinations 3/5 or 4/4 with factor.</p>
            <p>Voluntary filing often worthwhile: average refund ~€1,000.</p>
          </>
        ),
      },
      {
        id: "expats",
        title: "Special Rules for Expats",
        content: (
          <>
            <p>
              <strong>183-day rule:</strong> If present in Germany {" >"}183 days in any 12-month period, you become tax resident.
            </p>
            <p>
              <strong>Double tax treaties:</strong> Germany has treaties with ~90 countries to avoid double taxation.
              Typically use exemption method with progression or credit method.
            </p>
            <p>
              <strong>Incoming expatriates:</strong> May qualify for flat 25% tax on German-sourced income for first 5 years
              (limited to certain conditions, rarely used in practice).
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the tax-free allowance in Germany for 2026?",
        answer: "The Grundfreibetrag is €12,348 for single taxpayers and €24,696 for married couples filing jointly.",
      },
      {
        question: "When is the German tax return deadline?",
        answer: "July 31 of the following year, or February 28 of the second following year if using a tax advisor.",
      },
      {
        question: "Do I pay German tax on worldwide income?",
        answer: "Yes, if you are a tax resident in Germany. Non-residents only pay tax on German-source income.",
      },
      {
        question: "What is the solidarity surcharge (Solidaritätszuschlag)?",
        answer: "A 5.5% surcharge on income tax. For 2026 the Freigrenze is €20,350 of income tax for Steuerklasse I (€40,700 for splitting / Steuerklasse III), with an 11.9% milder zone until the full 5.5% applies.",
      },
    ],
    relatedLinks: [
      { label: "Germany VAT Guide", href: "/tax/vat-rates/germany/guide" },
      { label: "Germany Salary Calculator", href: "/salary/salary-after-tax/germany" },
      { label: "BZSt Official Tax Info", href: "https://www.bzst.de" },
    ],
  },
  uk: {
    sections: [
      {
        id: "overview",
        title: "Overview of the UK Tax System",
        content: (
          <>
            <p>
              The UK tax year runs from <strong>6 April to 5 April</strong>. Income tax is collected
              via PAYE (Pay As You Earn) for employees and Self Assessment for self-employed
              individuals and those with complex tax affairs.
            </p>
            <p>
              The <strong>Personal Allowance</strong> for 2026/27 is £12,570 (frozen until 2028).
              This is the amount you can earn tax-free. It reduces by £1 for every £2 of income
              over £100,000, disappearing completely at £125,140.
            </p>
          </>
        ),
      },
      {
        id: "tax-brackets",
        title: "2026/27 Income Tax Bands",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Band</th>
                  <th className="pb-2 font-medium text-muted-foreground">Taxable Income</th>
                  <th className="pb-2 font-medium text-muted-foreground">Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">Personal Allowance</td><td className="py-2">Up to £12,570</td><td className="py-2">0%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Basic Rate</td><td className="py-2">£12,571 – £50,270</td><td className="py-2">20%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Higher Rate</td><td className="py-2">£50,271 – £125,140</td><td className="py-2">40%</td></tr>
                <tr><td className="py-2">Additional Rate</td><td className="py-2">Over £125,140</td><td className="py-2">45%</td></tr>
              </tbody>
            </table>
            <p>Different rates apply in Scotland (starter, basic, intermediate, higher, advanced, top).</p>
          </>
        ),
      },
      {
        id: "national-insurance",
        title: "National Insurance Contributions (NICs)",
        content: (
          <>
            <p><strong>Class 1 (Employees) 2026/27:</strong></p>
            <ul className="list-disc list-inside space-y-2">
              <li>Primary Threshold: £12,570/year (£242/week)</li>
              <li>Upper Earnings Limit: £50,270/year (£967/week)</li>
              <li>Rate between thresholds: 8%</li>
              <li>Rate above UEL: 2%</li>
            </ul>
            <p>Employer National Insurance rates are published separately on GOV.UK rates and thresholds for employers 2026 to 2027. This calculator models the employee share only.</p>
          </>
        ),
      },
      {
        id: "allowances",
        title: "Key Allowances & Reliefs",
        content: (
          <>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Marriage Allowance:</strong> Transfer £1,260 of unused Personal Allowance to spouse/civil partner (saves up to £252)</li>
              <li><strong>Blind Person&apos;s Allowance:</strong> £3,070 additional tax-free</li>
              <li><strong>Dividend Allowance:</strong> £500 tax-free (2026/27)</li>
              <li><strong>Personal Savings Allowance:</strong> £1,000 (basic rate), £500 (higher rate), £0 (additional rate)</li>
              <li><strong>Trading/Property Allowance:</strong> £1,000 each for small side income</li>
            </ul>
          </>
        ),
      },
      {
        id: "filing",
        title: "Filing & Deadlines",
        content: (
          <>
            <p><strong>Self Assessment deadlines:</strong></p>
            <ul className="list-disc list-inside space-y-2">
              <li>Paper returns: 31 October following tax year</li>
              <li>Online returns: 31 January following tax year</li>
              <li>Payment due: 31 January (plus payments on account)</li>
            </ul>
            <p>PAYE employees typically do not need to file unless income {" >"} £150,000, untaxed income {" >"} £2,500, or claiming reliefs.</p>
          </>
        ),
      },
      {
        id: "expats",
        title: "Non-Residents & Expats",
        content: (
          <>
            <p>
              <strong>Statutory Residence Test (SRT)</strong> determines residency automatically based on days in UK, ties, and work patterns.
            </p>
            <p>
              <strong>Split year treatment</strong> may apply when arriving/leaving UK mid-year.
            </p>
            <p>
              <strong>Non-residents:</strong> Only taxed on UK-source income. Can claim Personal Allowance if EEA citizen or under double tax treaty.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the Personal Allowance for 2026/27?",
        answer: "£12,570. It reduces by £1 for every £2 of income over £100,000.",
      },
      {
        question: "When is the UK tax year?",
        answer: "6 April to 5 April the following year.",
      },
      {
        question: "Do I need to file a tax return if I'm employed?",
        answer: "Not usually, unless your income exceeds £150,000, you have untaxed income over £2,500, or need to claim specific reliefs.",
      },
      {
        question: "What are the Scottish income tax rates?",
        answer: "Scotland has 6 bands: Starter 19%, Basic 20%, Intermediate 21%, Higher 42%, Advanced 45%, Top 48%.",
      },
    ],
    relatedLinks: [
      { label: "UK VAT Guide", href: "/tax/vat-rates/uk/guide" },
      { label: "UK Salary Calculator", href: "/salary/salary-after-tax/uk" },
      { label: "HMRC Official Guidance", href: "https://www.gov.uk/income-tax-rates" },
    ],
  },
  canada: {
    sections: [
      {
        id: "overview",
        title: "Overview of the Canadian Tax System",
        content: (
          <>
            <p>
              Canada has a <strong>federal + provincial/territorial</strong> tax system.
              Both levels collect income tax, and you file a single return with the CRA
              (Canada Revenue Agency) for all provinces except Quebec.
            </p>
            <p>
              The tax year is the <strong>calendar year</strong>. Returns are due <strong>April 30</strong>
              (June 15 for self-employed, but payment still due April 30).
            </p>
            <p>
              The <strong>Basic Personal Amount (BPA)</strong> for 2026 is $16,452 federally.
              Provinces have their own BPAs (e.g., Ontario $12,989, Alberta $22,769).
            </p>
          </>
        ),
      },
      {
        id: "federal-brackets",
        title: "2026 Federal Tax Brackets",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Taxable Income</th>
                  <th className="pb-2 font-medium text-muted-foreground">Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">First $58,523</td><td className="py-2">14%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$58,523 – $117,045</td><td className="py-2">20.5%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$117,045 – $181,440</td><td className="py-2">26%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$181,440 – $258,482</td><td className="py-2">29%</td></tr>
                <tr><td className="py-2">Over $258,482</td><td className="py-2">33%</td></tr>
              </tbody>
            </table>
            <p>Provincial brackets apply on top. See our <Link href="/salary/salary-after-tax/canada" className="text-primary hover:underline">Canada calculator</Link> for combined rates by province.</p>
          </>
        ),
      },
      {
        id: "cpp-ei",
        title: "CPP/QPP & EI Contributions",
        content: (
          <>
            <p><strong>CPP (Canada Pension Plan) 2026:</strong></p>
            <ul className="list-disc list-inside space-y-2">
              <li>Employee rate: 5.95% (CPP1 on $3,500–$74,600) + 4% (CPP2 on $74,600–$85,000)</li>
              <li>Employer matches</li>
            </ul>
            <p><strong>EI (Employment Insurance) 2026:</strong></p>
            <ul className="list-disc list-inside space-y-2">
              <li>Employee rate: 1.63% on insurable earnings up to $68,900</li>
              <li>Employer pays 1.4x employee rate</li>
            </ul>
            <p>Quebec uses QPP 6.30% (plus 4% QPP2 on $74,600–$85,000), QPIP 0.430% to $103,000, the reduced 1.30% Quebec EI rate to $68,900, and a 16.5% abatement on basic federal tax.</p>
          </>
        ),
      },
      {
        id: "credits",
        title: "Key Tax Credits & Deductions",
        content: (
          <>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Canada Employment Amount:</strong> $1,425 (2025) non-refundable credit</li>
              <li><strong>Canada Caregiver Credit:</strong> Up to $8,885 for infirm dependants</li>
              <li><strong>Medical Expense Credit:</strong> 15% federal + provincial on expenses {" >"} 3% of net income or $2,635</li>
              <li><strong>Charitable Donations:</strong> 15% on first $200, 29% (33% for highest bracket) on excess</li>
              <li><strong>Tuition Tax Credit:</strong> Carried forward indefinitely, transferable to spouse/parent</li>
              <li><strong>RRSP Contributions:</strong> Deductible up to 18% of earned income (max $32,490 for 2025)</li>
            </ul>
          </>
        ),
      },
      {
        id: "filing",
        title: "Filing Requirements",
        content: (
          <>
            <p>Most residents must file. Even if no tax payable, filing accesses benefits (GST/HST credit, Canada Child Benefit, etc.).</p>
            <p>Deadlines: <strong>April 30</strong> for most; <strong>June 15</strong> for self-employed (interest on balance owing starts April 30).</p>
            <p>NETFILE-certified software or CRA My Account for electronic filing. Paper returns accepted but slower.</p>
          </>
        ),
      },
      {
        id: "provincial",
        title: "Provincial/Territorial Differences",
        content: (
          <>
            <p>Each province/territory sets its own brackets, rates, and credits. Key examples (2026, from CRA T4127 / Revenu Québec):</p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Ontario:</strong> 5.05% – 13.16%, BPA $12,989, surtax on high income (surtax is not in this calculator)</li>
              <li><strong>British Columbia:</strong> 5.06% – 20.5% (7 brackets), BPA $13,216</li>
              <li><strong>Alberta:</strong> 8% – 15% (from $61,200), BPA $22,769</li>
              <li><strong>Quebec:</strong> 14% – 25.75%, separate return (Revenu Qu&eacute;bec), BPA $18,952</li>
            </ul>
            <p>Use our calculator&apos;s province selector for accurate combined rates.</p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the Basic Personal Amount for 2026?",
        answer: "Federal BPA is $16,452. Each province has its own BPA (e.g., Ontario $12,989, Alberta $22,769).",
      },
      {
        question: "When are Canadian tax returns due?",
        answer: "April 30 for most individuals. June 15 for self-employed (but any balance owing is due April 30).",
      },
      {
        question: "Do I file federal and provincial taxes separately?",
        answer: "No, except for Quebec. One return to CRA covers both federal and provincial tax for other provinces.",
      },
      {
        question: "What's the difference between CPP and QPP?",
        answer: "QPP is Quebec's pension plan: 6.30% to the YMPE plus 4% QPP2 to the YAMPE. Quebec also uses QPIP, a lower EI rate (1.30%), and a 16.5% federal abatement. Other provinces use CPP and EI.",
      },
    ],
    relatedLinks: [
      { label: "Canada VAT/GST Guide", href: "/tax/vat-rates/canada/guide" },
      { label: "Canada Salary Calculator", href: "/salary/salary-after-tax/canada" },
      { label: "CRA Official Rates", href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html" },
    ],
  },
  australia: {
    sections: [
      {
        id: "overview",
        title: "Overview of the Australian Tax System",
        content: (
          <>
            <p>
              The Australian financial year runs from <strong>1 July to 30 June</strong>.
              The ATO (Australian Taxation Office) administers the system.
              Most employees have tax withheld via PAYG (Pay As You Go).
            </p>
            <p>
              Australia uses a <strong>tax-free threshold</strong> of $18,200 instead of a personal allowance.
              Income up to this amount is taxed at 0%. From 1 July 2026 the first taxable band is 15%.
            </p>
          </>
        ),
      },
      {
        id: "tax-brackets",
        title: "2026-27 Resident Tax Rates",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Taxable Income</th>
                  <th className="pb-2 font-medium text-muted-foreground">Tax on This Income</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">0 – $18,200</td><td className="py-2">Nil</td></tr>
                <tr className="border-b border-border"><td className="py-2">$18,201 – $45,000</td><td className="py-2">15c for each $1 over $18,200</td></tr>
                <tr className="border-b border-border"><td className="py-2">$45,001 – $135,000</td><td className="py-2">$4,020 + 30c for each $1 over $45,000</td></tr>
                <tr className="border-b border-border"><td className="py-2">$135,001 – $190,000</td><td className="py-2">$31,020 + 37c for each $1 over $135,000</td></tr>
                <tr><td className="py-2">$190,001 and over</td><td className="py-2">$51,370 + 45c for each $1 over $190,000</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "medicare",
        title: "Medicare Levy & Surcharge",
        content: (
          <>
            <p><strong>Medicare Levy:</strong> 2% of taxable income (low-income exemptions/reductions apply).</p>
            <p><strong>Medicare Levy Surcharge (MLS):</strong> Additional 1–1.5% for singles {" >"}$97,000 / families {" >"}$194,000 without private hospital cover.</p>
            <p>Foreign residents generally do not pay Medicare levy.</p>
          </>
        ),
      },
      {
        id: "offsets",
        title: "Tax Offsets (Rebates)",
        content: (
          <>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Low Income Tax Offset (LITO):</strong> Up to $700 for taxable income ≤ $37,500, phases out by $66,667</li>
              <li><strong>Low and Middle Income Tax Offset (LMITO):</strong> Ended 30 June 2022</li>
              <li><strong>Senior Australians and Pensioners Tax Offset (SAPTO):</strong> For eligible seniors</li>
              <li><strong>Zone Tax Offset:</strong> For remote area residents</li>
            </ul>
          </>
        ),
      },
      {
        id: "super",
        title: "Superannuation",
        content: (
          <>
            <p><strong>Superannuation Guarantee (SG):</strong> 12% from 1 July 2025 of ordinary time earnings, paid by employer to super fund. Super is not deducted in this calculator.</p>
            <p>Concessional contributions cap: $30,000/year (taxed at 15% in fund).</p>
            <p>Non-concessional cap: $120,000/year (after-tax contributions).</p>
            <p>Salary sacrifice and personal deductible contributions count toward concessional cap.</p>
          </>
        ),
      },
      {
        id: "filing",
        title: "Lodging Your Tax Return",
        content: (
          <>
            <p>Due <strong>31 October</strong> following financial year (or later via registered tax agent).</p>
            <p>Most lodge via myTax (ATO online), tax agent, or paper.</p>
            <p>Pre-filled data available from employers, banks, health funds, etc. by late July.</p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the tax-free threshold in Australia?",
        answer: "$18,200 per financial year. If you earn less than this, you pay no income tax.",
      },
      {
        question: "When is the Australian financial year?",
        answer: "1 July to 30 June.",
      },
      {
        question: "Do I pay Medicare levy on top of income tax?",
        answer: "Yes, 2% of taxable income for most residents, in addition to income tax. Low-income earners may qualify for reduction or exemption.",
      },
      {
        question: "What is superannuation?",
        answer: "Australia's mandatory retirement savings system. Employers must pay 12% of ordinary time earnings into a super fund from 1 July 2025.",
      },
    ],
    relatedLinks: [
      { label: "Australia VAT/GST Guide", href: "/tax/vat-rates/australia/guide" },
      { label: "Australia Salary Calculator", href: "/salary/salary-after-tax/australia" },
      { label: "ATO Official Rates", href: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents" },
    ],
  },
  us: {
    sections: [
      {
        id: "overview",
        title: "Overview of the US Tax System",
        content: (
          <>
            <p>
              The US federal tax year is the <strong>calendar year</strong>. Returns due{" "}
              <strong>April 15</strong> (extended to October 15 with Form 4868). Most states
              follow the same calendar.
            </p>
            <p>
              The <strong>Standard Deduction</strong> for 2026 is $16,100 (single),
              $32,200 (married filing jointly), $24,150 (head of household)
              (IRS Rev. Proc. 2025-32). No personal exemption since 2018 (TCJA).
            </p>
            <p>
              Federal tax is progressive with 7 brackets. Most states also impose income tax
              (9 states have no income tax: AK, FL, NV, NH, SD, TN, TX, WA, WY).
            </p>
          </>
        ),
      },
      {
        id: "federal-brackets",
        title: "2026 Federal Tax Brackets (Single Filers)",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Taxable Income</th>
                  <th className="pb-2 font-medium text-muted-foreground">Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">$0 – $12,400</td><td className="py-2">10%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$12,400 – $50,400</td><td className="py-2">12%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$50,400 – $105,700</td><td className="py-2">22%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$105,700 – $201,775</td><td className="py-2">24%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$201,775 – $256,225</td><td className="py-2">32%</td></tr>
                <tr className="border-b border-border"><td className="py-2">$256,225 – $640,600</td><td className="py-2">35%</td></tr>
                <tr><td className="py-2">Over $640,600</td><td className="py-2">37%</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "fica",
        title: "FICA: Social Security & Medicare",
        content: (
          <>
            <p><strong>Social Security (OASDI):</strong> 6.2% on first $184,500 (2026 wage base). Employer matches.</p>
            <p><strong>Medicare (HI):</strong> 1.45% on all wages. Employer matches.</p>
            <p><strong>Additional Medicare Tax:</strong> 0.9% on wages {" >"} $200,000 (single) / $250,000 (MFJ) — employee only.</p>
            <p>Self-employed pay both halves (12.4% + 2.9% = 15.3%) but deduct half as business expense.</p>
          </>
        ),
      },
      {
        id: "deductions-credits",
        title: "Key Deductions & Credits",
        content: (
          <>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Itemized vs Standard:</strong> Choose higher. Common itemized: SALT (capped $10k), mortgage interest, charitable, medical {" >"}7.5% AGI</li>
              <li><strong>Child Tax Credit:</strong> $2,000 per qualifying child (partially refundable)</li>
              <li><strong>Earned Income Tax Credit (EITC):</strong> Up to $8,046 (2025, 3+ children)</li>
              <li><strong>Education Credits:</strong> AOTC $2,500, Lifetime Learning $2,000</li>
              <li><strong>Retirement:</strong> 401(k) $23,500, IRA $7,000 (catch-up 50+: $7,500/$1,000)</li>
              <li><strong>HSA:</strong> $4,300 self / $8,550 family (2025), triple tax advantage</li>
            </ul>
          </>
        ),
      },
      {
        id: "state-tax",
        title: "State Income Tax",
        content: (
          <>
            <p>41 states + DC have broad-based income tax. Rates vary from flat (e.g., CO 4.4%, IL 4.95%) to progressive (CA up to 13.3%, NY up to 10.9%).</p>
            <p>9 states with no wage income tax: Alaska, Florida, Nevada, New Hampshire (dividends/interest only), South Dakota, Tennessee, Texas, Washington, Wyoming.</p>
            <p>Some cities impose local income tax (NYC, Philadelphia, Detroit, etc.).</p>
          </>
        ),
      },
      {
        id: "filing",
        title: "Filing Requirements",
        content: (
          <>
            <p>Must file if gross income exceeds standard deduction for your filing status + age.</p>
            <p>E-file via IRS Free File (AGI ≤ $84,000), commercial software, or tax pro.</p>
            <p>Extensions: Form 4868 gives 6 months to file (not to pay). Estimated tax payments due quarterly for self-employed/high income.</p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the standard deduction for 2026?",
        answer: "Single: $16,100; Married Filing Jointly: $32,200; Head of Household: $24,150. Additional amounts for 65+/blind.",
      },
      {
        question: "When are US tax returns due?",
        answer: "April 15 (or next business day). Extended to October 15 with Form 4868.",
      },
      {
        question: "Do I pay Social Security tax on all income?",
        answer: "No, only on first $184,500 (2026 wage base). Medicare tax applies to all wages with additional 0.9% over $200k.",
      },
      {
        question: "Which states have no income tax?",
        answer: "Alaska, Florida, Nevada, New Hampshire (dividends/interest only), South Dakota, Tennessee, Texas, Washington, Wyoming.",
      },
    ],
    relatedLinks: [
      { label: "US Sales Tax Guide", href: "/tax/sales-tax" },
      { label: "US Salary Calculator", href: "/salary/salary-after-tax/us" },
      { label: "IRS Tax Brackets", href: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026" },
    ],
  },
};

export default async function CountrySalaryGuidePage({ params }: GuidePageProps) {
  const { country: slug } = await params;
  const country = countries.find((c) => c.slug === slug);

  if (!country) notFound();

  const content = guideContent[slug];
  if (!content) notFound();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Salary", href: "/salary" },
    { label: "Salary After Tax", href: "/salary/salary-after-tax" },
    { label: country.name, href: `/salary/salary-after-tax/${slug}` },
    { label: "Tax Guide", href: `/salary/salary-after-tax/${slug}/guide` },
  ];
  const canonicalPath = `/salary/salary-after-tax/${slug}/guide`;

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-4xl px-6 py-8">
        <GuideContent
          title={`${country.name} Income Tax Guide`}
          description={`Income tax in ${country.name}: brackets, deductions, filing deadlines and expat rules.`}
          breadcrumbItems={breadcrumbItems}
          canonicalPath={canonicalPath}
          sections={content.sections}
          faqs={content.faqs}
          relatedLinks={content.relatedLinks}
        />

        <AdPlaceholder slot="mid-content" className="mt-8" />

        <SiloLinks silo="salary" currentPath={`/salary/salary-after-tax/${slug}`} />
      </main>
      <SiteFooter />
    </>
  );
}