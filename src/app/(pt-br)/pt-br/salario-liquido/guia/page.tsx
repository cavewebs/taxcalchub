import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import { BRAZIL_CLT_CONSTANTS, calculateBrazilClt } from "@/lib/brazil-clt";
import { formatLocaleMoney, formatLocaleNumber } from "@/lib/i18n-format";
import { pageMetadata } from "@/lib/seo";

const PATH = "/pt-br/salario-liquido/guia";
const title = "Guia do salário líquido CLT 2026";
const description =
  "Como o INSS e o IRRF saem do salário bruto em 2026: tabela mensal, dependentes, desconto simplificado, Lei 15.270 e 13º salário.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "pt_BR",
});

const money = (value: number) => formatLocaleMoney(value, "pt-BR", "BRL");
const sample = calculateBrazilClt({ monthlyGross: 5000, dependents: 0 });
const sampleHigh = calculateBrazilClt({ monthlyGross: 8000, dependents: 1 });

const faqs = [
  {
    question: "Por que o líquido anual não é o mensal vezes 13?",
    answer:
      "Porque o 13º tem fato gerador próprio. INSS e IRRF do 13º usam a remuneração da gratificação, não o holerite de novembro. Esta página multiplica o mês por 12 para um recado anual simples.",
  },
  {
    question: "Quando o desconto simplificado perde para o legal?",
    answer: `O desconto simplificado é ${money(BRAZIL_CLT_CONSTANTS.IRRF_SIMPLIFIED)} por mês. O legal é o INSS do mês mais ${money(BRAZIL_CLT_CONSTANTS.DEPENDENT_DEDUCTION)} por dependente. A calculadora usa o maior dos dois.`,
  },
];

export default function PtBrSalaryGuidePage() {
  return (
    <LocalePage locale="pt-BR" path={PATH}>
      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt-br" },
          { label: "Salário líquido", href: "/pt-br/salario-liquido" },
          { label: "Guia" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>

      <article className="prose-like mt-8 space-y-8 text-[15px] leading-relaxed text-[#374151]">
        <section>
          <h2 className="text-xl font-semibold text-ink">Do bruto ao líquido</h2>
          <p className="mt-2">
            No CLT o holerite parte do salário bruto. Dali saem a contribuição
            previdenciária do empregado (INSS) e o imposto de renda retido na
            fonte (IRRF). O que sobra é o salário líquido, o valor que cai na
            conta. FGTS, vale-transporte e benefícios não são este líquido.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">INSS mensal 2026</h2>
          <p className="mt-2">
            A tabela do INSS é progressiva: cada faixa tem a sua alíquota, e a
            contribuição para no teto. A Portaria MPS/MF nº 13/2026 publica a
            tabela mensal; a calculadora usa esses cortes, não um percentual
            único sobre o salário inteiro.
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {BRAZIL_CLT_CONSTANTS.INSS_MONTHLY.map((band) => (
              <li key={band.min}>
                {money(band.min)} a {money(band.max)}:{" "}
                {formatLocaleNumber(band.rate * 100, "pt-BR", 1)}%
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">IRRF, dependentes e Lei 15.270</h2>
          <p className="mt-2">
            A base do IRRF é o bruto menos a maior entre duas opções: o desconto
            simplificado de {money(BRAZIL_CLT_CONSTANTS.IRRF_SIMPLIFIED)} ou o
            desconto legal (INSS + {money(BRAZIL_CLT_CONSTANTS.DEPENDENT_DEDUCTION)}{" "}
            por dependente). Sobre essa base corre a tabela mensal da Receita.
            A Lei nº 15.270/2025 reduz o imposto: até R$ 5.000 brutos o IRRF
            fica zerado; entre R$ 5.000 e R$ 7.350 a redução vai minguando.
          </p>
          <p className="mt-3 rounded border border-[#e5e5e5] bg-card p-4 text-sm">
            Em {money(5000)} brutos, sem dependente: INSS {money(sample.inss)},
            IRRF {money(sample.irrF)}, líquido {money(sample.monthlyNet)}. Em{" "}
            {money(8000)} com um dependente: INSS {money(sampleHigh.inss)}, IRRF{" "}
            {money(sampleHigh.irrF)}, líquido {money(sampleHigh.monthlyNet)}.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">13º salário</h2>
          <p className="mt-2">
            O 13º não entra no “vezes 12” desta calculadora. Ele tem retenção
            própria de INSS e IRRF na gratificação. Se você precisa do líquido
            do ano-calendário com 13º, some o holerite de dezembro da
            gratificação ao total dos 12 meses.
          </p>
        </section>
      </article>

      <p className="mt-8 text-sm">
        <Link href="/pt-br/salario-liquido" className="text-primary hover:underline">
          Abrir a calculadora de salário líquido
        </Link>
      </p>

      <FAQSection
        faqs={faqs}
        heading="Perguntas frequentes"
        inLanguage="pt-BR"
        countLabel={`${faqs.length} respostas`}
      />
    </LocalePage>
  );
}
