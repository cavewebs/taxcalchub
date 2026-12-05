import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import { vatRates } from "@/data/vat-rates";
import { formatLocaleMoney, formatLocalePercent } from "@/lib/i18n-format";
import { pageMetadata } from "@/lib/seo";

const PATH = "/pt-br/icms/guia";
const data = vatRates.find((item) => item.slug === "brazil")!;
const title = "Guia do ICMS 2026";
const description =
  "Como o ICMS incide no preço: alíquotas internas, interestaduais, Substituição Tributária e o que muda com o IBS/CBS.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PATH,
  locale: "pt_BR",
});

const money = (value: number) => formatLocaleMoney(value, "pt-BR", "BRL");
const exampleVat = 1000 * (data.standardRate / 100);

const faqs = [
  {
    question: "ICMS é o IVA brasileiro?",
    answer:
      "É o imposto estadual sobre circulação de mercadorias e sobre alguns serviços de comunicação e transporte. Não cobre serviços de ISS. O IVA dual (IBS e CBS) entra em transição depois; em 2026 o ICMS ainda é o que aparece na nota na maior parte das operações.",
  },
  {
    question: "Por que a calculadora começa em 17%?",
    answer: `Porque ${formatLocalePercent(data.standardRate, "pt-BR")} é uma alíquota interna frequente. SP, por exemplo, usa 18 % em várias mercadorias. Sempre confira o regulamento do estado da operação.`,
  },
];

export default function PtBrIcmsGuidePage() {
  return (
    <LocalePage locale="pt-BR" path={PATH}>
      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt-br" },
          { label: "ICMS", href: "/pt-br/icms" },
          { label: "Guia" },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>

      <article className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#374151]">
        <section>
          <h2 className="text-xl font-semibold text-ink">O que o ICMS tributa</h2>
          <p className="mt-2">
            Cada estado define a alíquota interna. Operações interestaduais
            usam 7 % ou 12 %, conforme a origem e o destino. Há regimes
            especiais, isenções e Substituição Tributária que a calculadora
            de preço não resolve.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-ink">Conta de um preço</h2>
          <p className="mt-2">
            Para somar o imposto: valor sem ICMS × (1 + alíquota). Para
            obter a base a partir do preço cheio: valor com ICMS ÷ (1 +
            alíquota). Em {money(1000)} sem imposto a {formatLocalePercent(data.standardRate, "pt-BR")},
            o ICMS é {money(exampleVat)}.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-ink">IBS e CBS</h2>
          <p className="mt-2">
            A reforma tributária cria o IVA dual. Enquanto a transição não
            substitui o ICMS na nota do dia a dia, esta página trata do
            imposto estadual vigente. Não usamos alíquotas de IBS/CBS de
            teste como se já fossem o ICMS.
          </p>
        </section>
      </article>

      <p className="mt-8 text-sm">
        <Link href="/pt-br/icms" className="text-primary hover:underline">
          Abrir a calculadora de ICMS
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
