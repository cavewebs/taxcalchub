import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AdPlaceholder from "@/components/AdPlaceholder";
import SiloLinks from "@/components/SiloLinks";
import { GuideContent } from "@/components/GuideContent";
import { vatRates } from "@/data/vat-rates";
import { formatPercent } from "@/lib/formatting";

interface GuidePageProps {
  params: Promise<{ country: string }>;
}

export async function generateStaticParams() {
  return vatRates.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { country: slug } = await params;
  const country = vatRates.find((c) => c.slug === slug);
  if (!country) return {};

  return {
    title: `${country.name} VAT Guide – Rates, Registration & Compliance | TaxCalcBase`,
    description: `Complete guide to VAT in ${country.name}. Standard and reduced rates, registration thresholds, filing requirements, and cross-border rules.`,
    alternates: {
      canonical: `/tax/vat-rates/${slug}/guide/`,
    },
  };
}

const vatGuideContent: Record<string, {
  sections: Array<{ id: string; title: string; content: React.ReactNode }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ label: string; href: string }>;
}> = {
  germany: {
    sections: [
      {
        id: "overview",
        title: "Overview of German VAT (USt/MwSt)",
        content: (
          <>
            <p>
              Germany applies <strong>Umsatzsteuer (USt)</strong>, commonly called Mehrwertsteuer (MwSt).
              It&apos;s an EU-harmonized VAT system administered by the Bundeszentralamt für Steuern (BZSt).
            </p>
            <p>
              The standard rate is <strong>{formatPercent(19)}</strong>. Reduced rate of <strong>{formatPercent(7)}</strong>
              applies to food, books, newspapers, public transport, hotel accommodation, and certain cultural services.
            </p>
            <p>
              VAT returns are filed <strong>monthly</strong> (if prior year VAT {" >"} €7,500), <strong>quarterly</strong>
              (if €1,000–€7,500), or <strong>annually</strong> (if {"<"} €1,000). Deadline: 10th day after period end.
            </p>
          </>
        ),
      },
      {
        id: "rates",
        title: "VAT Rates in Detail",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Category</th>
                  <th className="pb-2 font-medium text-muted-foreground">Rate</th>
                  <th className="pb-2 font-medium text-muted-foreground">Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">Standard</td><td className="py-2 font-semibold">19%</td><td className="py-2">Most goods & services</td></tr>
                <tr className="border-b border-border"><td className="py-2">Reduced</td><td className="py-2 font-semibold">7%</td><td className="py-2">Food, books, transport, hotels, cultural events</td></tr>
                <tr><td className="py-2">Exempt</td><td className="py-2 font-semibold">0%</td><td className="py-2">Exports, intra-EU supplies, financial/insurance services</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "registration",
        title: "Registration Requirements",
        content: (
          <>
            <p><strong>Mandatory registration:</strong> Annual turnover {" >"} €22,000 (or expected to exceed).</p>
            <p><strong>Voluntary registration:</strong> Possible below threshold to reclaim input VAT.</p>
            <p><strong>Non-EU businesses:</strong> Must register for German VAT if making taxable supplies in Germany (no threshold). May need fiscal representative.</p>
            <p><strong>OSS/IOSS:</strong> For cross-border B2C services and distance sales, use One-Stop Shop to avoid multiple EU registrations.</p>
          </>
        ),
      },
      {
        id: "invoicing",
        title: "Invoicing Rules",
        content: (
          <>
            <p>German VAT invoices (Rechnungen) must include:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Full name/address of supplier and customer</li>
              <li>Supplier&apos;s VAT ID (Steuernummer or USt-IdNr)</li>
              <li>Date of issue and sequential number</li>
              <li>Description and quantity of goods/services</li>
              <li>Net amount, VAT rate, VAT amount for each rate</li>
              <li>Gross total</li>
            </ul>
            <p>Simplified invoices allowed for amounts ≤ €250 (Kleinbetragsrechnung).</p>
            <p>Electronic invoicing (XRechnung/ZUGFeRD) mandatory for B2G since 2020; B2B e-invoicing mandate from 2025.</p>
          </>
        ),
      },
      {
        id: "filing",
        title: "Filing & Payment",
        content: (
          <>
            <p><strong>VAT Return (Umsatzsteuervoranmeldung):</strong> Filed electronically via ELSTER portal.</p>
            <p><strong>Frequency & Deadlines:</strong></p>
            <ul className="list-disc list-inside space-y-2">
              <li>Monthly: 10th of following month (prior year VAT {" >"} €7,500)</li>
              <li>Quarterly: 10th after quarter-end (prior year VAT €1,000–€7,500)</li>
              <li>Annual: July 31 following year (prior year VAT {"<"} €1,000)</li>
            </ul>
            <p><strong>Annual Return (Umsatzsteuererklärung):</strong> Due July 31 following year (Feb 28 with tax advisor).</p>
            <p><strong>Payments:</strong> Monthly/quarterly prepayments based on prior periods; annual reconciliation.</p>
          </>
        ),
      },
      {
        id: "cross-border",
        title: "Cross-Border Transactions",
        content: (
          <>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Intra-EU B2B supplies:</strong> 0% VAT (reverse charge), report in EC Sales List (ZM) monthly</li>
              <li><strong>Intra-EU B2C distance sales:</strong> Destination VAT applies if {" >"} €10,000 EU-wide; use OSS</li>
              <li><strong>Imports:</strong> Import VAT (Einfuhrumsatzsteuer) at border, deferrable with permit</li>
              <li><strong>Services B2B:</strong> Generally taxed at customer&apos;s location (reverse charge)</li>
              <li><strong>Services B2C:</strong> Taxed at supplier&apos;s location (exceptions: digital, admission, transport)</li>
            </ul>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the standard VAT rate in Germany?",
        answer: "19% (standard), 7% (reduced for food, books, transport, hotels, cultural services).",
      },
      {
        question: "When do I need to register for German VAT?",
        answer: "Mandatory if annual turnover exceeds €22,000. Non-EU businesses must register immediately for any taxable supplies.",
      },
      {
        question: "How often are VAT returns filed?",
        answer: "Monthly (prior VAT > €7,500), quarterly (€1,000–€7,500), or annually (< €1,000). Due 10th after period.",
      },
      {
        question: "What is the OSS scheme?",
        answer: "One-Stop Shop allows EU businesses to report cross-border B2C sales via a single quarterly return in their home country.",
      },
    ],
    relatedLinks: [
      { label: "Germany Income Tax Guide", href: "/salary/salary-after-tax/germany/guide" },
      { label: "Germany VAT Calculator", href: "/tax/vat-rates/germany" },
      { label: "BZSt Official Portal", href: "https://www.bzst.de" },
    ],
  },
  uk: {
    sections: [
      {
        id: "overview",
        title: "Overview of UK VAT",
        content: (
          <>
            <p>
              UK VAT is administered by <strong>HMRC</strong>. Post-Brexit, the UK sets its own rates
              but largely mirrors EU principles. The standard rate is <strong>20%</strong>.
            </p>
            <p>
              Reduced rate <strong>5%</strong> applies to domestic fuel/power, energy-saving materials,
              children&apos;s car seats, and sanitary products.
              Zero rate (0%) applies to most food, books, children&apos;s clothes, prescriptions, and exports.
            </p>
            <p>
              <strong>Making Tax Digital (MTD):</strong> Mandatory for VAT-registered businesses
              (software-linked digital records + quarterly returns via API).
            </p>
          </>
        ),
      },
      {
        id: "rates",
        title: "VAT Rates",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Rate</th>
                  <th className="pb-2 font-medium text-muted-foreground">Percentage</th>
                  <th className="pb-2 font-medium text-muted-foreground">Main Categories</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">Standard</td><td className="py-2 font-semibold">20%</td><td className="py-2">Most goods & services</td></tr>
                <tr className="border-b border-border"><td className="py-2">Reduced</td><td className="py-2 font-semibold">5%</td><td className="py-2">Domestic fuel, energy-saving, child seats, sanitary</td></tr>
                <tr className="border-b border-border"><td className="py-2">Zero</td><td className="py-2 font-semibold">0%</td><td className="py-2">Food, books, children&apos;s clothes, exports, prescriptions</td></tr>
                <tr><td className="py-2">Exempt</td><td className="py-2 font-semibold">No VAT</td><td className="py-2">Insurance, finance, education, health, postage</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "registration",
        title: "Registration Thresholds",
        content: (
          <>
            <p><strong>Compulsory registration:</strong> Taxable turnover {" >"} £90,000 in rolling 12 months (from April 2024).</p>
            <p><strong>Voluntary registration:</strong> Available below threshold — useful to reclaim input VAT.</p>
            <p><strong>Non-UK businesses:</strong> Must register if making taxable supplies in UK (no threshold for non-established).</p>
            <p><strong>Group registration:</strong> Companies under common control can register as single taxable person.</p>
          </>
        ),
      },
      {
        id: "returns",
        title: "VAT Returns & MTD",
        content: (
          <>
            <p><strong>Frequency:</strong> Quarterly (standard). Monthly available for regular repayments. Annual for small businesses ({"<"}£1.35M).</p>
            <p><strong>Deadlines:</strong> 1 calendar month + 7 days after period end. Payment same deadline.</p>
            <p><strong>MTD requirements:</strong> Compatible software, digital links, API submission. Penalties for non-compliance (points-based system).</p>
            <p><strong>Flat Rate Scheme:</strong> Simplified for turnover ≤ £150,000. Pay fixed % of gross turnover (varies by sector). Limited input VAT recovery.</p>
          </>
        ),
      },
      {
        id: "post-brexit",
        title: "Post-Brexit Cross-Border Rules",
        content: (
          <>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Goods to EU:</strong> Export from UK (0% VAT), import into EU (import VAT due). Need EU EORI & possibly EU VAT registration.</li>
              <li><strong>Goods from EU:</strong> Import into UK (postponed VAT accounting available), no UK VAT on export from EU.</li>
              <li><strong>Services B2B:</strong> Generally taxed at customer&apos;s location. UK business supplying EU services = no UK VAT.</li>
              <li><strong>Digital services B2C:</strong> Must register for OSS in EU or use UK&apos;s non-union OSS equivalent.</li>
              <li><strong>Northern Ireland:</strong> Special protocol — aligns with EU VAT rules for goods. NI VAT numbers start with XI.</li>
            </ul>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the UK VAT registration threshold?",
        answer: "£90,000 taxable turnover in a rolling 12-month period (from April 2024).",
      },
      {
        question: "What are the UK VAT rates?",
        answer: "Standard 20%, Reduced 5% (fuel, energy-saving, child seats), Zero 0% (food, books, children&apos;s clothes, exports).",
      },
      {
        question: "How often are UK VAT returns filed?",
        answer: "Quarterly by default. Monthly if regular repayments. Annual if turnover < £1.35M. Deadline: 1 month + 7 days.",
      },
      {
        question: "What changed for UK-EU trade after Brexit?",
        answer: "UK is now a third country for EU VAT. Exports/imports replace intra-community supplies. Northern Ireland follows EU goods rules.",
      },
    ],
    relatedLinks: [
      { label: "UK Income Tax Guide", href: "/salary/salary-after-tax/uk/guide" },
      { label: "UK VAT Calculator", href: "/tax/vat-rates/uk" },
      { label: "HMRC VAT Guidance", href: "https://www.gov.uk/vat-rates" },
    ],
  },
  canada: {
    sections: [
      {
        id: "overview",
        title: "Overview of Canadian GST/HST/QST",
        content: (
          <>
            <p>
              Canada has a federal <strong>GST (5%)</strong> plus provincial sales taxes. Some provinces
              harmonize into <strong>HST</strong> (GST + provincial portion). Quebec has separate <strong>QST (9.975%)</strong>.
            </p>
            <p>
              <strong>HST provinces:</strong> Ontario (13%), NB/NL/NS/PE (15%).
              <strong>GST + PST provinces:</strong> BC (5% + 7%), SK (5% + 6%), MB (5% + 7%).
              <strong>GST only:</strong> Alberta, NU, NT, YT.
              <strong>QST:</strong> Quebec (5% GST + 9.975% QST).
            </p>
          </>
        ),
      },
      {
        id: "rates",
        title: "Combined Rates by Province (2025)",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Province</th>
                  <th className="pb-2 font-medium text-muted-foreground">Type</th>
                  <th className="pb-2 font-medium text-muted-foreground">GST</th>
                  <th className="pb-2 font-medium text-muted-foreground">Provincial</th>
                  <th className="pb-2 font-medium text-muted-foreground">Combined</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">Ontario</td><td className="py-2">HST</td><td className="py-2">5%</td><td className="py-2">8%</td><td className="py-2 font-semibold">13%</td></tr>
                <tr className="border-b border-border"><td className="py-2">New Brunswick</td><td className="py-2">HST</td><td className="py-2">5%</td><td className="py-2">10%</td><td className="py-2 font-semibold">15%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Newfoundland</td><td className="py-2">HST</td><td className="py-2">5%</td><td className="py-2">10%</td><td className="py-2 font-semibold">15%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Nova Scotia</td><td className="py-2">HST</td><td className="py-2">5%</td><td className="py-2">10%</td><td className="py-2 font-semibold">15%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Prince Edward Island</td><td className="py-2">HST</td><td className="py-2">5%</td><td className="py-2">10%</td><td className="py-2 font-semibold">15%</td></tr>
                <tr className="border-b border-border"><td className="py-2">British Columbia</td><td className="py-2">GST+PST</td><td className="py-2">5%</td><td className="py-2">7%</td><td className="py-2 font-semibold">12%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Saskatchewan</td><td className="py-2">GST+PST</td><td className="py-2">5%</td><td className="py-2">6%</td><td className="py-2 font-semibold">11%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Manitoba</td><td className="py-2">GST+PST</td><td className="py-2">5%</td><td className="py-2">7%</td><td className="py-2 font-semibold">12%</td></tr>
                <tr className="border-b border-border"><td className="py-2">Quebec</td><td className="py-2">GST+QST</td><td className="py-2">5%</td><td className="py-2">9.975%</td><td className="py-2 font-semibold">14.975%</td></tr>
                <tr><td className="py-2">Alberta/NT/NU/YT</td><td className="py-2">GST only</td><td className="py-2">5%</td><td className="py-2">0%</td><td className="py-2 font-semibold">5%</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "registration",
        title: "Registration Requirements",
        content: (
          <>
            <p><strong>Small supplier threshold:</strong> $30,000 worldwide taxable revenue in last 4 quarters (or single quarter).</p>
            <p>Voluntary registration available below threshold. Non-residents making taxable supplies in Canada must register (no threshold).</p>
            <p><strong>Quebec:</strong> Separate QST registration with Revenu Québec (threshold $30,000).</p>
          </>
        ),
      },
      {
        id: "filing",
        title: "Filing Frequencies & Deadlines",
        content: (
          <>
            <p><strong>GST/HST (CRA):</strong></p>
            <ul className="list-disc list-inside space-y-2">
              <li>Monthly: Revenue {" >"} $6M (due end of following month)</li>
              <li>Quarterly: $1.5M – $6M (due end of month after quarter)</li>
              <li>Annually: {"<"} $1.5M (due 3 months after year-end)</li>
            </ul>
            <p><strong>QST (Revenu Québec):</strong> Similar thresholds, filed separately.</p>
            <p><strong>NetFile/NETFILE:</strong> Electronic filing mandatory for most registrants.</p>
          </>
        ),
      },
      {
        id: "itc",
        title: "Input Tax Credits (ITCs)",
        content: (
          <>
            <p>Registrants claim ITCs for GST/HST/QST paid on business inputs.</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Must have valid invoice with supplier&apos;s BN/GST number</li>
              <li>Claim in reporting period when invoice received (or within 4 years)</li>
              <li>Restrictions: meals/entertainment 50%, club dues, personal use portion</li>
              <li>Capital property: ITCs recaptured on change of use</li>
            </ul>
            <p>Quick Method available for small businesses (≤$400k): pay fixed % of revenue, no ITC tracking.</p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the difference between GST, HST, and PST?",
        answer: "GST is federal 5%. HST combines GST + provincial (13-15%). PST is separate provincial tax in BC, SK, MB. Quebec has QST.",
      },
      {
        question: "When must I register for GST/HST?",
        answer: "When worldwide taxable revenue exceeds $30,000 in last 4 quarters (or single quarter).",
      },
      {
        question: "How do I know which rate to charge?",
        answer: "Based on place of supply rules — generally the province where the customer receives the goods/services.",
      },
      {
        question: "Can I claim ITCs on meals?",
        answer: "Only 50% of eligible meal/entertainment expenses (same as income tax rule).",
      },
    ],
    relatedLinks: [
      { label: "Canada Income Tax Guide", href: "/salary/salary-after-tax/canada/guide" },
      { label: "Canada VAT/GST Calculator", href: "/tax/vat-rates/canada" },
      { label: "CRA GST/HST Info", href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    ],
  },
  australia: {
    sections: [
      {
        id: "overview",
        title: "Overview of Australian GST",
        content: (
          <>
            <p>
              Australia&apos;s <strong>GST</strong> is a 10% broad-based tax on most goods, services,
              and other items consumed in Australia. Administered by the ATO.
            </p>
            <p>
              The GST is similar to VAT but with fewer reduced rates. Most food, health, education,
              and exports are <strong>GST-free</strong> (0%). Financial supplies and residential rent are
              <strong>input-taxed</strong> (no GST on supply, no input credits).
            </p>
          </>
        ),
      },
      {
        id: "rates",
        title: "GST Categories",
        content: (
          <>
            <table className="w-full text-left border-collapse my-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted-foreground">Category</th>
                  <th className="pb-2 font-medium text-muted-foreground">Rate</th>
                  <th className="pb-2 font-medium text-muted-foreground">Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2">Taxable</td><td className="py-2 font-semibold">10%</td><td className="py-2">Most goods & services</td></tr>
                <tr className="border-b border-border"><td className="py-2">GST-free</td><td className="py-2 font-semibold">0%</td><td className="py-2">Basic food, health, education, exports, childcare</td></tr>
                <tr className="border-b border-border"><td className="py-2">Input-taxed</td><td className="py-2 font-semibold">No GST</td><td className="py-2">Financial services, residential rent, precious metals</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "registration",
        title: "Registration",
        content: (
          <>
            <p><strong>Compulsory:</strong> GST turnover ≥ $75,000 ($150,000 for non-profits). Ride-sourcing/taxi drivers: no threshold.</p>
            <p><strong>Voluntary:</strong> Available below threshold.</p>
            <p><strong>Non-residents:</strong> Must register if making taxable supplies connected with Australia (simplified registration available).</p>
            <p>Register via Australian Business Register (ABR) — get ABN + GST registration simultaneously.</p>
          </>
        ),
      },
      {
        id: "bas",
        title: "Business Activity Statements (BAS)",
        content: (
          <>
            <p><strong>Monthly:</strong> Turnover ≥ $20M (due 21st of following month).</p>
            <p><strong>Quarterly:</strong> Turnover {"<"} $20M (due 28th after quarter: Oct 28, Feb 28, Apr 28, Jul 28).</p>
            <p><strong>Annually:</strong> Voluntary for turnover {"<"} $75,000 (due Oct 31 following year).</p>
            <p>BAS reports: GST collected, GST credits, PAYG withholding, PAYG instalments, other taxes.</p>
            <p>Lodge electronically via ATO Online Services, tax agent, or SBR-enabled software.</p>
          </>
        ),
      },
      {
        id: "credits",
        title: "GST Credits",
        content: (
          <>
            <p>Claim credits for GST included in price of business purchases.</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Must have valid tax invoice (supplier&apos;s ABN, GST amount shown)</li>
              <li>Claim in same BAS period as invoice (or within 4 years)</li>
              <li>No credits for: GST-free purchases, input-taxed purchases, private use portion</li>
              <li>Adjustment events: change of use, bad debts, annual apportionment</li>
            </ul>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: "What is the Australian GST rate?",
        answer: "10% on taxable supplies. Many basic foods, health, education, and exports are GST-free (0%).",
      },
      {
        question: "What is the GST registration threshold?",
        answer: "$75,000 annual GST turnover ($150,000 for non-profits). No threshold for ride-sourcing drivers.",
      },
      {
        question: "How often do I lodge a BAS?",
        answer: "Quarterly (standard), monthly if turnover ≥ $20M, annually if voluntary and turnover < $75,000.",
      },
      {
        question: "What's the difference between GST-free and input-taxed?",
        answer: "GST-free: 0% GST charged, can claim input credits. Input-taxed: no GST charged, cannot claim input credits (e.g., financial services, residential rent).",
      },
    ],
    relatedLinks: [
      { label: "Australia Income Tax Guide", href: "/salary/salary-after-tax/australia/guide" },
      { label: "Australia GST Calculator", href: "/tax/vat-rates/australia" },
      { label: "ATO GST Guidance", href: "https://www.ato.gov.au/business/gst" },
    ],
  },
};

export default async function CountryVATGuidePage({ params }: GuidePageProps) {
  const { country: slug } = await params;
  const country = vatRates.find((c) => c.slug === slug);

  if (!country) notFound();

  const content = vatGuideContent[slug];
  if (!content) notFound();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Tax", href: "/tax" },
    { label: "VAT Rates", href: "/tax/vat-rates" },
    { label: country.name, href: `/tax/vat-rates/${slug}` },
    { label: "VAT Guide", href: `/tax/vat-rates/${slug}/guide` },
  ];
  const canonicalPath = `/tax/vat-rates/${slug}/guide`;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <GuideContent
          title={`${country.name} VAT Guide`}
          description={`Complete guide to VAT/GST in ${country.name}. Rates, registration, filing, invoicing, and cross-border rules.`}
          breadcrumbItems={breadcrumbItems}
          canonicalPath={canonicalPath}
          sections={content.sections}
          faqs={content.faqs}
          relatedLinks={content.relatedLinks}
        />

        <AdPlaceholder slot="mid-content" className="mt-8" />

        <SiloLinks silo="tax" currentPath={`/tax/vat-rates/${slug}`} />
      </main>
      <SiteFooter />
    </>
  );
}