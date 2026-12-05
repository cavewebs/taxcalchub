import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import GermanyBruttoNettoCalculator from "@/components/calculators/GermanyBruttoNettoCalculator";
import { getCountryBySlug } from "@/data/countries";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { isSafeUrl } from "@/lib/formatting";
import { calculateSalaryBreakdown } from "@/lib/salary";
import {
  buildCanonical,
  buildWebApplicationSchema,
  pageMetadata,
} from "@/lib/seo";

const PATH = "/de/brutto-netto-rechner";
const title = "Brutto-Netto-Rechner 2026";
const description =
  "Gehaltsrechner 2026: Brutto zu Netto nach Lohnsteuer, Sozialabgaben (KV/PV/RV/AV), Kirchensteuer nach Bundesland und Kinderlos-Zuschlag.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "de_DE",
});

const germany = getCountryBySlug("germany")!;
const money = (value: number) => formatLocaleMoney(value, "de", "EUR");
const monthly = 4000;
const sample = calculateSalaryBreakdown(germany, monthly * 12, {
  germanyChildless: true,
});
const withChurch = calculateSalaryBreakdown(germany, monthly * 12, {
  germanyChildless: true,
  germanyChurchTaxRate: 0.09,
});
const withChild = calculateSalaryBreakdown(germany, monthly * 12, {
  germanyChildless: false,
});

const faqs = [
  {
    question: "Wie rechne ich Brutto in Netto um?",
    answer: `Vom Brutto gehen Lohnsteuer und der Arbeitnehmeranteil der Sozialabgaben ab. Bei ${money(monthly)} brutto im Monat (kinderlos, ohne Kirche) sind das ${money(sample.incomeTax / 12)} Lohnsteuer und ${money(sample.socialSecurity / 12)} Sozialabgaben. Netto ${money(sample.net / 12)}.`,
  },
  {
    question: "Welche Steuerklasse steckt im Rechner?",
    answer:
      "Steuerklasse I ist der Standard. II zieht den Entlastungsbetrag von 4.260 € ab, III splittet, IV entspricht I für einen Alleinverdiener. V und VI sind Näherungen ohne den Partnerlohn (kein Grundfreibetrag; VI ohne Werbungskostenpauschale).",
  },
  {
    question: "Wie wird die Kirchensteuer gerechnet?",
    answer: `Als Zuschlag auf die Lohnsteuer: 8 % in Baden-Württemberg und Bayern, 9 % in den übrigen Ländern. Bei ${money(monthly)} brutto und 9 % Kirchensteuer sind das ${money((withChurch.churchTax ?? 0) / 12)} im Monat.`,
  },
  {
    question: "Was ist der Kinderlos-Zuschlag in der Pflegeversicherung?",
    answer: `Kinderlose Arbeitnehmer zahlen 0,6 Prozentpunkte mehr in der PV. Ohne den Zuschlag sinken die Sozialabgaben im Beispiel von ${money(sample.socialSecurity / 12)} auf ${money(withChild.socialSecurity / 12)} im Monat. Den Abschlag ab dem zweiten Kind bilden wir nicht ab.`,
  },
];

export default function DeSalaryPage() {
  const appSchema = buildWebApplicationSchema(
    title,
    description,
    buildCanonical(PATH)
  );

  return (
    <LocalePage locale="de" path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ ...appSchema, inLanguage: "de" }),
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Start", href: "/de" },
          { label: "Brutto-Netto-Rechner" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Gehaltsrechner für Deutschland: Monatsbrutto eingeben, Netto nach
        Lohnsteuer und Sozialabgaben lesen. Kirchensteuer nach Bundesland und
        der Kinderlos-Zuschlag in der Pflegeversicherung sind abwählbar.
      </p>

      <div className="mt-8">
        <GermanyBruttoNettoCalculator />
      </div>

      <AdPlaceholder slot="below-calculator" className="mt-8" />

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">
          Beispiel: {money(monthly)} brutto im Monat
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Kinderlos, ohne Kirchensteuer: Lohnsteuer {money(sample.incomeTax / 12)},
          Sozialabgaben {money(sample.socialSecurity / 12)}, Netto{" "}
          {money(sample.net / 12)}. Im Jahr {money(sample.net)}. Dieselben
          Zahlen liefert der Rechner oben.
        </p>
      </section>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Quellen 2026</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {germany.sources.map((source) => (
            <li key={source.url}>
              {isSafeUrl(source.url) ? (
                <a href={source.url} className="text-primary hover:underline">
                  {source.label.replace("2.9%", "2,9 %")}
                </a>
              ) : (
                source.label
              )}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          <Link
            href="/de/brutto-netto-rechner/leitfaden"
            className="text-primary hover:underline"
          >
            Leitfaden zum Brutto-Netto-Rechner
          </Link>
        </p>
      </section>

      <FAQSection
        faqs={faqs}
        heading="Häufige Fragen"
        inLanguage="de"
        countLabel={`${faqs.length} Antworten`}
      />
    </LocalePage>
  );
}
