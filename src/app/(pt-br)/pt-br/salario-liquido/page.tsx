import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import BrazilCltCalculator from "@/components/calculators/BrazilCltCalculator";
import { getCountryBySlug } from "@/data/countries";
import { calculateBrazilClt } from "@/lib/brazil-clt";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { isSafeUrl } from "@/lib/formatting";
import {
  buildCanonical,
  buildWebApplicationSchema,
  pageMetadata,
} from "@/lib/seo";

const PATH = "/pt-br/salario-liquido";
const title = "Calculadora de salário líquido 2026";
const description =
  "Calcular salário líquido 2026 no CLT: INSS, IRRF, dependentes e o líquido em reais. Informe o bruto mensal; o anual aparece na sequência.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "pt_BR",
});

const brazil = getCountryBySlug("brazil")!;
const money = (value: number) => formatLocaleMoney(value, "pt-BR", "BRL");
const sample = calculateBrazilClt({ monthlyGross: 5000, dependents: 0 });
const sampleHigh = calculateBrazilClt({ monthlyGross: 8000, dependents: 1 });

const faqs = [
  {
    question: "Como calcular o salário líquido no CLT?",
    answer: `Do salário bruto mensal saem o INSS do empregado e o IRRF. Em ${money(5000)} brutos, sem dependente, o INSS fica em ${money(sample.inss)} e o IRRF em ${money(sample.irrF)}, porque a Lei 15.270 zera o imposto até R$ 5.000. O líquido é ${money(sample.monthlyNet)}.`,
  },
  {
    question: "O cálculo usa o salário mensal ou o anual?",
    answer:
      "O input padrão é o salário bruto mensal, como no holerite. O resultado também mostra o bruto e o líquido em 12 meses. O 13º salário não entra nessa multiplicação: ele é pago e tributado à parte.",
  },
  {
    question: "O que muda com dependentes no IRRF?",
    answer: `Cada dependente abate ${money(189.59)} na base, se o desconto legal (INSS + dependentes) superar o desconto simplificado de ${money(607.2)}. Em ${money(8000)} brutos com um dependente, o líquido mensal sai ${money(sampleHigh.monthlyNet)}.`,
  },
  {
    question: "O FGTS entra no líquido?",
    answer:
      "Não. O FGTS é depósito do empregador na conta vinculada, não um desconto do holerite. Esta calculadora mostra o que cai na conta depois de INSS e IRRF.",
  },
];

export default function PtBrSalaryPage() {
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
          { label: "Salário líquido" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Calcule o salário líquido CLT depois do INSS e do IRRF. Use o bruto
        mensal e, se houver, o número de dependentes no imposto de renda. Os
        totais anuais são o mês vezes 12, sem 13º.
      </p>

      <div className="mt-8">
        <BrazilCltCalculator />
      </div>

      <AdPlaceholder slot="below-calculator" className="mt-8" />

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">
          Exemplo: {money(5000)} brutos, sem dependente
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          INSS {money(sample.inss)} (tabela mensal progressiva). Dedução do
          IRRF: desconto simplificado de {money(sample.deductionAmount)}. Base{" "}
          {money(sample.taxableBase)}. IRRF {money(sample.irrF)} depois da
          redução da Lei 15.270. Líquido {money(sample.monthlyNet)} no mês,{" "}
          {money(sample.annualNet)} em 12 meses. Os números vêm do mesmo motor
          da calculadora acima.
        </p>
      </section>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Fontes 2026</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {[
            {
              url: brazil.sources[0]?.url,
              label: "Tabelas IRPF 2026 da Receita Federal",
            },
            {
              url: brazil.sources[1]?.url,
              label: "Lei nº 15.270/2025 (redução do IRPF)",
            },
            {
              url: brazil.sources[2]?.url,
              label: "Tabela de contribuição mensal do INSS 2026",
            },
          ].map((source) => (
            <li key={source.label}>
              {source.url && isSafeUrl(source.url) ? (
                <a href={source.url} className="text-primary hover:underline">
                  {source.label}
                </a>
              ) : (
                source.label
              )}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Leia o{" "}
          <Link href="/pt-br/salario-liquido/guia" className="text-primary hover:underline">
            guia do salário líquido CLT
          </Link>
          .
        </p>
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
