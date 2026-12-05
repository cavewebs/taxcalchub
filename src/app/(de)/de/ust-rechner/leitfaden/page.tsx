import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import { vatRates } from "@/data/vat-rates";
import { formatLocaleMoney, formatLocalePercent } from "@/lib/i18n-format";
import { pageMetadata } from "@/lib/seo";

const PATH = "/de/ust-rechner/leitfaden";
const data = vatRates.find((item) => item.slug === "germany")!;
const title = "Leitfaden Umsatzsteuer 2026";
const description =
  "Regelsteuersatz 19 %, ermäßigter Satz 7 %: so rechnen Sie Umsatzsteuer in Deutschland auf oder heraus.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "de_DE",
});

const money = (value: number) => formatLocaleMoney(value, "de", "EUR");
const faqs = [
  {
    question: "Steht 19 % im Gesetz?",
    answer: `Ja. § 12 Abs. 1 UStG setzt den allgemeinen Steuersatz auf ${formatLocalePercent(data.standardRate, "de")}. Absatz 2 listet die Fälle für ${formatLocalePercent(data.reducedRates[0] ?? 7, "de")}.`,
  },
  {
    question: "Warum darf ich nicht 19 % vom Brutto abziehen?",
    answer: `Weil die Steuer im Brutto schon enthalten ist. ${money(119)} brutto enthalten ${money(19)} Steuer. 19 % von ${money(119)} wären ${money(22.61)} und damit zu viel.`,
  },
];

export default function DeUstGuidePage() {
  return (
    <LocalePage locale="de" path={PATH}>
      <Breadcrumbs
        items={[
          { label: "Start", href: "/de" },
          { label: "USt-Rechner", href: "/de/ust-rechner" },
          { label: "Leitfaden" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>

      <article className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#374151]">
        <section>
          <h2 className="text-xl font-semibold text-ink">Zwei Sätze, eine Formel</h2>
          <p className="mt-2">
            Brutto = Netto × (1 + Satz). Netto = Brutto ÷ (1 + Satz). Der
            Rechner oben auf der USt-Seite macht genau das, mit Beträgen in
            Euro und deutschem Zahlenformat.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-ink">Was der Rechner nicht ist</h2>
          <p className="mt-2">
            Keine Vorsteuerprüfung, keine Ist-Versteuerung, keine
            Kleinunternehmerregelung nach § 19 UStG. Für eine Rechnung mit
            19 % oder 7 % reicht die Aufschlag-/Herausrechenfunktion.
          </p>
        </section>
      </article>

      <p className="mt-8 text-sm">
        <Link href="/de/ust-rechner" className="text-primary hover:underline">
          Zum USt-Rechner
        </Link>
      </p>

      <FAQSection
        faqs={faqs}
        heading="Häufige Fragen"
        inLanguage="de"
        countLabel={`${faqs.length} Antworten`}
      />
    </LocalePage>
  );
}
