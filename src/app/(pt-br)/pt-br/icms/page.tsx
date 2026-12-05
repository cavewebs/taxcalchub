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

const PATH = "/pt-br/icms";
const data = vatRates.find((item) => item.slug === "brazil")!;
const title = "Calculadora de ICMS";
const description =
  "Some ou tire ICMS de um preço em reais. A alíquota padrão de partida é 17%; ajuste para o estado e o tipo de operação.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "pt_BR",
});

const money = (value: number) => formatLocaleMoney(value, "pt-BR", "BRL");
const exampleNet = 1000;
const exampleVat = exampleNet * (data.standardRate / 100);
const exampleGross = exampleNet + exampleVat;

const faqs = [
  {
    question: "Qual é a alíquota de ICMS no Brasil?",
    answer: `Não existe uma alíquota única nacional. Muitos estados usam 17 % ou 18 % nas operações internas. Esta ferramenta começa em ${formatLocalePercent(data.standardRate, "pt-BR")} e deixa você trocar o percentual.`,
  },
  {
    question: "Como somar ICMS a um preço?",
    answer: `Multiplique o valor sem imposto por ${formatLocalePercent(data.standardRate, "pt-BR")}. Em ${money(exampleNet)}, o imposto a ${formatLocalePercent(data.standardRate, "pt-BR")} é ${money(exampleVat)} e o total fica ${money(exampleGross)}.`,
  },
  {
    question: "Como tirar ICMS de um preço cheio?",
    answer:
      "Divida o valor com imposto por (1 + alíquota). Não desconte a alíquota direto do bruto: isso deixa um resíduo.",
  },
  {
    question: "Isso substitui a apuração do ICMS da empresa?",
    answer:
      "Não. Falta crédito, Substituição Tributária, diferencial de alíquota e o NCM. Use a ferramenta para um preço isolado.",
  },
];

export default function PtBrIcmsPage() {
  const appSchema = buildWebApplicationSchema(
    title,
    description,
    buildCanonical(PATH)
  );

  return (
    <LocalePage locale="pt-BR" path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ ...appSchema, inLanguage: "pt-BR" }),
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt-br" },
          { label: "ICMS" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Some ou tire ICMS de um valor. A partida é {formatLocalePercent(data.standardRate, "pt-BR")},
        uma alíquota interna comum. Troque o percentual se o seu estado ou a
        mercadoria usarem outra.
      </p>

      <div className="mb-8 mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">Alíquota de partida</p>
          <p className="mt-1 text-3xl font-bold text-primary">
            {formatLocalePercent(data.standardRate, "pt-BR")}
          </p>
        </div>
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">Outras faixas usuais</p>
          <p className="mt-1 text-3xl font-bold text-ink">
            {data.reducedRates.map((rate) => formatLocalePercent(rate, "pt-BR")).join(", ")}
          </p>
        </div>
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">Moeda</p>
          <p className="mt-1 text-3xl font-bold text-ink">BRL (R$)</p>
        </div>
      </div>

      <CalculatorCard>
        <VATCalculator
          defaultRate={data.standardRate}
          currencySymbol={data.currencySymbol}
          currency="BRL"
          locale="pt-BR"
        />
      </CalculatorCard>

      <AdPlaceholder slot="below-calculator" className="mt-8" />

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Exemplo em reais</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {money(exampleNet)} sem imposto + {formatLocalePercent(data.standardRate, "pt-BR")} ={" "}
          {money(exampleVat)} de ICMS e {money(exampleGross)} no total. O motor
          da calculadora acima usa a mesma conta.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          <Link href="/pt-br/icms/guia" className="text-primary hover:underline">
            Guia do ICMS
          </Link>
        </p>
      </section>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Fontes</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {data.sources.map((source) => (
            <li key={source.url}>
              {isSafeUrl(source.url) ? (
                <a href={source.url} className="text-primary hover:underline">
                  Receita Federal: tributos (ICMS e IPI)
                </a>
              ) : (
                "Receita Federal: tributos (ICMS e IPI)"
              )}
            </li>
          ))}
        </ul>
      </section>

      <FAQSection
        faqs={faqs}
        heading="Perguntas frequentes"
        inLanguage="pt-BR"
        countLabel={`${faqs.length} respostas`}
      />
    </LocalePage>
  );
}
