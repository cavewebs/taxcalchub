import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import CalculatorCard from "@/components/CalculatorCard";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import VATCalculator from "@/components/calculators/VATCalculator";
import { vatRates } from "@/data/vat-rates";
import { formatLocaleMoney, formatLocalePercent } from "@/lib/i18n-format";
import { isSafeUrl } from "@/lib/formatting";
import {
  buildCanonical,
  buildWebApplicationSchema,
  pageMetadata,
} from "@/lib/seo";

const PATH = "/de/ust-rechner";
const data = vatRates.find((item) => item.slug === "germany")!;
const title = "USt-Rechner 2026";
const description =
  "Umsatzsteuer aufschlagen oder herausrechnen: 19 % Regelsteuersatz oder 7 % ermäßigt, Beträge in Euro.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "de_DE",
});

const money = (value: number) => formatLocaleMoney(value, "de", "EUR");
const exampleNet = 1000;
const exampleVat = exampleNet * (data.standardRate / 100);
const exampleGross = exampleNet + exampleVat;

const faqs = [
  {
    question: "Wie hoch ist die Umsatzsteuer in Deutschland?",
    answer: `Der Regelsteuersatz ist ${formatLocalePercent(data.standardRate, "de")}. Der ermäßigte Satz beträgt ${formatLocalePercent(data.reducedRates[0] ?? 7, "de")} und gilt unter anderem für viele Lebensmittel und Bücher.`,
  },
  {
    question: "Wie rechne ich 19 % auf einen Nettobetrag auf?",
    answer: `Netto × 1,19. Aus ${money(exampleNet)} werden ${money(exampleVat)} Umsatzsteuer und ${money(exampleGross)} brutto.`,
  },
  {
    question: "Wie rechne ich die USt aus dem Bruttopreis heraus?",
    answer:
      "Brutto ÷ 1,19 (bzw. 1,07). Das ist nicht dasselbe wie 19 % vom Brutto abzuziehen.",
  },
];

export default function DeUstPage() {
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
          { label: "USt-Rechner" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Umsatzsteuer auf einen Nettobetrag aufschlagen oder aus einem
        Bruttopreis herausrechnen. Voreinstellung {formatLocalePercent(data.standardRate, "de")}.
      </p>

      <div className="mb-8 mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">Regelsteuersatz</p>
          <p className="mt-1 text-3xl font-bold text-primary">
            {formatLocalePercent(data.standardRate, "de")}
          </p>
        </div>
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">Ermäßigt</p>
          <p className="mt-1 text-3xl font-bold text-ink">
            {data.reducedRates.map((rate) => formatLocalePercent(rate, "de")).join(", ")}
          </p>
        </div>
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">Währung</p>
          <p className="mt-1 text-3xl font-bold text-ink">EUR (€)</p>
        </div>
      </div>

      <CalculatorCard>
        <VATCalculator
          defaultRate={data.standardRate}
          currencySymbol={data.currencySymbol}
          currency="EUR"
          locale="de"
        />
      </CalculatorCard>

      <AdPlaceholder slot="below-calculator" className="mt-8" />

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Beispiel</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {money(exampleNet)} netto + {formatLocalePercent(data.standardRate, "de")} ={" "}
          {money(exampleVat)} USt und {money(exampleGross)} brutto.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          <Link href="/de/ust-rechner/leitfaden" className="text-primary hover:underline">
            Leitfaden zur Umsatzsteuer
          </Link>
        </p>
      </section>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Quellen</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {data.sources.map((source) => (
            <li key={source.url}>
              {isSafeUrl(source.url) ? (
                <a href={source.url} className="text-primary hover:underline">
                  BZSt: Umsatzsteuersätze
                </a>
              ) : (
                source.label
              )}
            </li>
          ))}
        </ul>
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
