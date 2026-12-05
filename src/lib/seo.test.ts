import { describe, expect, it } from "vitest";
import { buildCanonical, countrySalaryTitle, pageMetadata } from "./seo";
import { SITE_URL } from "./site";

describe("buildCanonical", () => {
  it("uses the www host and a trailing slash", () => {
    expect(buildCanonical("/")).toBe("https://www.taxcalcbase.com/");
    expect(buildCanonical("/about")).toBe("https://www.taxcalcbase.com/about/");
    expect(buildCanonical("/salary/salary-after-tax/uk/")).toBe(
      "https://www.taxcalcbase.com/salary/salary-after-tax/uk/"
    );
  });

  it("does not use the apex host", () => {
    expect(buildCanonical("/privacy")).not.toContain("://taxcalcbase.com/");
    expect(buildCanonical("/privacy")).toContain("://www.taxcalcbase.com/");
  });
});

describe("pageMetadata", () => {
  it("sets a self-canonical and matching Open Graph URL", () => {
    const metadata = pageMetadata({
      title: "Privacy Policy",
      description: "How TaxCalcBase handles data.",
      path: "/privacy",
    });
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/privacy/`);
    expect(metadata.openGraph?.url).toBe(`${SITE_URL}/privacy/`);
    expect(metadata.openGraph?.title).toBe("Privacy Policy");
    expect(metadata.alternates?.languages).toBeUndefined();
    expect(metadata.openGraph?.images).toEqual([
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TaxCalcBase – free salary, tax and freelance calculators",
      },
    ]);
  });
});

describe("hreflang metadata", () => {
  it("sets reciprocal languages on the English Brazil salary page", () => {
    const metadata = pageMetadata({
      title: "Brazil",
      description: "Salary after tax in Brazil.",
      path: "/salary/salary-after-tax/brazil",
    });
    expect(metadata.alternates?.languages).toMatchObject({
      en: `${SITE_URL}/salary/salary-after-tax/brazil/`,
      "pt-BR": `${SITE_URL}/pt-br/salario-liquido/`,
      "x-default": `${SITE_URL}/salary/salary-after-tax/brazil/`,
    });
    expect(metadata.alternates?.languages).not.toHaveProperty("de");
  });

  it("sets es_MX Open Graph locale on the Mexico salary page", () => {
    const metadata = pageMetadata({
      title: "Calculadora sueldo neto ISR 2026",
      description: "ISR Anexo 8.",
      path: "/es-mx/sueldo-neto",
      locale: "es_MX",
    });
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/es-mx/sueldo-neto/`);
    expect(metadata.openGraph?.locale).toBe("es_MX");
    expect(metadata.alternates?.languages).toMatchObject({
      "es-MX": `${SITE_URL}/es-mx/sueldo-neto/`,
      en: `${SITE_URL}/salary/salary-after-tax/mexico/`,
    });
    expect(metadata.alternates?.languages).not.toHaveProperty("es-ES");
  });

  it("sets a self-canonical and pt_BR Open Graph locale on the localised page", () => {
    const metadata = pageMetadata({
      title: "Calculadora de salário líquido 2026",
      description: "Calcular salário líquido CLT.",
      path: "/pt-br/salario-liquido",
      locale: "pt_BR",
    });
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/pt-br/salario-liquido/`);
    expect(metadata.openGraph?.locale).toBe("pt_BR");
    expect(metadata.openGraph?.url).toBe(`${SITE_URL}/pt-br/salario-liquido/`);
  });
});

describe("countrySalaryTitle", () => {
  it("year-stamps UK and US with short names", () => {
    expect(
      countrySalaryTitle({ slug: "uk", name: "United Kingdom", taxYear: "2026-27" })
    ).toBe("UK Salary After Tax Calculator 2026/27");
    expect(
      countrySalaryTitle({ slug: "us", name: "United States", taxYear: "2026" })
    ).toBe("US Salary After Tax Calculator 2026");
  });
});
