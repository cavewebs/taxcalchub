import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import { getCountryBySlug } from "@/data/countries";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { calculateSalaryBreakdown } from "@/lib/salary";
import { pageMetadata } from "@/lib/seo";

const PATH = "/de/brutto-netto-rechner/leitfaden";
const title = "Leitfaden Brutto-Netto 2026";
const description =
  "Lohnsteuer, Sozialabgaben, Kirchensteuer und Pflegeversicherung 2026: was der Gehaltsrechner abbildet und was der BMF-Programmablaufplan noch offen lässt.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "de_DE",
});

const germany = getCountryBySlug("germany")!;
const money = (value: number) => formatLocaleMoney(value, "de", "EUR");
const sample = calculateSalaryBreakdown(germany, 48000, { germanyChildless: true });

const faqs = [
  {
    question: "Wie wird der Solidaritätszuschlag gerechnet?",
    answer:
      "5,5 % der Lohnsteuer, aber erst oberhalb der Freigrenze von 20.350 € (40.700 € in Steuerklasse III). In der Milderungszone sind es 11,9 % des Betrags oberhalb der Freigrenze, bis der volle Satz greift.",
  },
  {
    question: "Gilt das Modell für Verheiratete?",
    answer:
      "Steuerklasse III splittet das zu versteuernde Einkommen. Das Faktorverfahren und der echte PAP für III/V mit zwei Löhnen fehlen weiter.",
  },
];

export default function DeSalaryGuidePage() {
  return (
    <LocalePage locale="de" path={PATH}>
      <Breadcrumbs
        items={[
          { label: "Start", href: "/de" },
          { label: "Brutto-Netto-Rechner", href: "/de/brutto-netto-rechner" },
          { label: "Leitfaden" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>

      <article className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#374151]">
        <section>
          <h2 className="text-xl font-semibold text-ink">Vom Brutto zum Netto</h2>
          <p className="mt-2">
            Das Bruttogehalt ist die vertragliche Vergütung. Davon gehen die
            Lohnsteuer nach § 32a EStG und der Arbeitnehmeranteil zur
            Sozialversicherung (Kranken-, Pflege-, Renten- und
            Arbeitslosenversicherung). Was bleibt, ist das Nettogehalt.
          </p>
          <p className="mt-3 rounded border border-[#e5e5e5] bg-card p-4 text-sm">
            Beispiel 4.000,00 € brutto im Monat, kinderlos, ohne Kirche:
            Lohnsteuer {money(sample.incomeTax / 12)}, Sozialabgaben{" "}
            {money(sample.socialSecurity / 12)}, Netto {money(sample.net / 12)}.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-ink">Lohnsteuer, nicht der volle PAP</h2>
          <p className="mt-2">
            Der Grundfreibetrag 2026 liegt bei 12.348 €. Der Tarif folgt der
            Formel in § 32a EStG (Jahresmodell, nicht die monatliche
            PAP-Tabelle). Steuerklasse I bis VI ist wählbar; V und VI bleiben
            Näherungen. Der Solidaritätszuschlag sitzt auf der Lohnsteuer.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-ink">Sozialabgaben</h2>
          <p className="mt-2">
            Bis zur Beitragsbemessungsgrenze der KV/PV (69.750 €) setzt das
            Modell 21,75 % an: RV 9,3 %, AV 1,3 %, KV 7,3 % plus die Hälfte
            des durchschnittlichen Zusatzbeitrags 2,9 % plus PV 2,4 % für
            Kinderlose. Mit Kind fällt der PV-Satz um 0,6 Punkte auf 21,15 %.
            Oberhalb der KV-Grenze bis zur RV-Grenze (101.400 €) bleiben
            10,6 % (RV + AV).
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-ink">Kirchensteuer</h2>
          <p className="mt-2">
            Wer kirchensteuerpflichtig ist, zahlt 8 % der Lohnsteuer in
            Baden-Württemberg und Bayern, sonst 9 %. Das Bundesland im
            Rechner setzt nur diesen Satz; es ändert nicht den
            Lohnsteuertarif.
          </p>
        </section>
      </article>

      <p className="mt-8 text-sm">
        <Link href="/de/brutto-netto-rechner" className="text-primary hover:underline">
          Zum Brutto-Netto-Rechner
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
