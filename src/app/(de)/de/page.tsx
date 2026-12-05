import type { Metadata } from "next";
import Link from "next/link";
import { LocalePage } from "@/components/LocaleChrome";
import { getCountryBySlug } from "@/data/countries";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { calculateSalaryBreakdown } from "@/lib/salary";
import { pageMetadata, buildCanonical } from "@/lib/seo";

const PATH = "/de";
const title = "Brutto-Netto-Rechner und USt-Rechner für Deutschland";
const description =
  "Gehaltsrechner 2026: Brutto zu Netto nach Lohnsteuer und Sozialabgaben, plus Umsatzsteuer 19 % und 7 %. Amtlich belegte Sätze.";

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description,
    path: PATH,
    locale: "de_DE",
  }),
  title: { absolute: title },
};

const germany = getCountryBySlug("germany")!;
const sample = calculateSalaryBreakdown(germany, 4000 * 12, {
  germanyChildless: true,
});
const money = (value: number) => formatLocaleMoney(value, "de", "EUR");

const tools = [
  {
    href: "/de/brutto-netto-rechner",
    title: "Brutto-Netto-Rechner",
    note: "Gehalt 2026",
    body: "Monatsbrutto eingeben. Lohnsteuer, Sozialabgaben (KV/PV/RV/AV), optional Kirchensteuer, Kinderlos-Zuschlag in der PV.",
  },
  {
    href: "/de/brutto-netto-rechner/leitfaden",
    title: "Leitfaden Gehalt",
    note: "EStG / SV",
    body: "Grundfreibetrag, Sozialversicherung, Kirchensteuer nach Bundesland, was Steuerklasse II–VI hier noch nicht kann.",
  },
  {
    href: "/de/ust-rechner",
    title: "USt-Rechner",
    note: "19 % / 7 %",
    body: "Umsatzsteuer aufschlagen oder aus dem Bruttopreis herausrechnen.",
  },
  {
    href: "/de/ust-rechner/leitfaden",
    title: "Leitfaden Umsatzsteuer",
    note: "§ 12 UStG",
    body: "Regelsteuersatz, ermäßigter Satz und die Rechenwege netto zu brutto.",
  },
];

export default function DeHomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TaxCalcBase Deutschland",
    inLanguage: "de",
    url: buildCanonical(PATH),
    description,
  };

  return (
    <LocalePage locale="de" path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
        Deutschland · 2026 · Kostenlos
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
        Was bleibt vom Bruttogehalt?
      </h1>
      <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[#374151]">
        Brutto-Netto-Rechner für 2026 mit Lohnsteuer und Sozialabgaben, plus
        ein USt-Rechner für 19 % und 7 %. Andere Länder auf dieser Website
        bleiben auf Englisch.
      </p>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
          Beispiel aus dem Rechner · 4.000,00 € brutto im Monat, kinderlos, ohne Kirche
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#374151]">
          Lohnsteuer {money(sample.incomeTax / 12)} im Monat.
          Sozialabgaben {money(sample.socialSecurity / 12)}. Netto{" "}
          <strong className="text-ink">{money(sample.net / 12)}</strong>.
          Im Jahr {money(sample.net)}.
        </p>
        <Link
          href="/de/brutto-netto-rechner"
          className="mt-4 inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
          style={{ borderRadius: 4 }}
        >
          Brutto-Netto rechnen
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="block h-full rounded border border-[#e5e5e5] bg-card p-5 hover:border-primary"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                {tool.note}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-ink">{tool.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {tool.body}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </LocalePage>
  );
}
