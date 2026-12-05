import type { Metadata } from "next";
import Link from "next/link";
import { LocalePage } from "@/components/LocaleChrome";
import { calculateBrazilClt } from "@/lib/brazil-clt";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { pageMetadata, buildCanonical } from "@/lib/seo";

const PATH = "/pt-br";
const title = "Calculadoras de salário líquido e ICMS no Brasil";
const description =
  "Calcule o salário líquido CLT 2026 depois do INSS e do IRRF, e some ou tire ICMS. Tabelas oficiais, em reais.";

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description,
    path: PATH,
    locale: "pt_BR",
  }),
  title: { absolute: title },
};

const sample = calculateBrazilClt({ monthlyGross: 5000, dependents: 0 });
const money = (value: number) => formatLocaleMoney(value, "pt-BR", "BRL");

const tools = [
  {
    href: "/pt-br/salario-liquido",
    title: "Salário líquido CLT",
    note: "INSS + IRRF",
    body: "Informe o salário bruto mensal e os dependentes. O resultado mostra INSS, IRRF e o líquido, com o total em 12 meses.",
  },
  {
    href: "/pt-br/salario-liquido/guia",
    title: "Guia do IRRF e do INSS",
    note: "2026",
    body: "Tabela mensal, desconto simplificado, Lei 15.270 e o que o 13º salário faz no cálculo.",
  },
  {
    href: "/pt-br/icms",
    title: "Calculadora de ICMS",
    note: "17%",
    body: "Some ou tire ICMS a uma alíquota que você escolhe. Serve para um preço, não para a apuração completa do estado.",
  },
  {
    href: "/pt-br/icms/guia",
    title: "Guia do ICMS",
    note: "Estadual",
    body: "Alíquotas internas, interestaduais e o recado sobre a reforma do IBS/CBS.",
  },
];

export default function PtBrHomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TaxCalcBase Brasil",
    inLanguage: "pt-BR",
    url: buildCanonical(PATH),
    description,
  };

  return (
    <LocalePage locale="pt-BR" path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
        Brasil · 2026 · Gratuito
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
        Quanto fica o salário líquido?
      </h1>
      <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[#374151]">
        Calculadora de salário líquido CLT para 2026, com INSS, IRRF e
        dependentes. Há também uma ferramenta para somar ou tirar ICMS de um
        preço. Os outros países do site continuam em inglês.
      </p>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
          Exemplo do motor · R$ 5.000 brutos, sem dependente
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#374151]">
          INSS {money(sample.inss)}. IRRF {money(sample.irrF)} (a Lei 15.270
          zera o imposto até R$ 5.000). Líquido mensal{" "}
          <strong className="text-ink">{money(sample.monthlyNet)}</strong>. Em
          12 meses, sem 13º: {money(sample.annualNet)}.
        </p>
        <Link
          href="/pt-br/salario-liquido"
          className="mt-4 inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
          style={{ borderRadius: 4 }}
        >
          Calcular salário líquido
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
