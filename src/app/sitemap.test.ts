import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  it("emits www URLs with trailing slashes", () => {
    expect(urls.length).toBeGreaterThan(50);
    for (const url of urls) {
      expect(url.startsWith("https://www.taxcalcbase.com/")).toBe(true);
      expect(url.endsWith("/")).toBe(true);
      expect(url).not.toMatch(/^https:\/\/taxcalcbase\.com\//);
    }
  });

  it("includes the pages that were missing or 404 on the live site", () => {
    expect(urls).toContain("https://www.taxcalcbase.com/about/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/salary/");
    expect(urls).toContain("https://www.taxcalcbase.com/freelance/freelance-rate/");
    expect(urls).toContain("https://www.taxcalcbase.com/salary/salary-after-tax/us/california/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/salary/alabama-new-york/");
    expect(urls).toContain("https://www.taxcalcbase.com/compare/salary/germany-uk/");
  });

  it("includes privacy and terms as their own URLs", () => {
    expect(urls).toContain("https://www.taxcalcbase.com/privacy/");
    expect(urls).toContain("https://www.taxcalcbase.com/terms/");
  });

  it("includes localised pt-BR, de and the new locale hubs", () => {
    expect(urls).toContain("https://www.taxcalcbase.com/pt-br/");
    expect(urls).toContain("https://www.taxcalcbase.com/pt-br/salario-liquido/");
    expect(urls).toContain("https://www.taxcalcbase.com/pt-br/salario-liquido/guia/");
    expect(urls).toContain("https://www.taxcalcbase.com/pt-br/icms/");
    expect(urls).toContain("https://www.taxcalcbase.com/pt-br/icms/guia/");
    expect(urls).toContain("https://www.taxcalcbase.com/de/");
    expect(urls).toContain("https://www.taxcalcbase.com/de/brutto-netto-rechner/");
    expect(urls).toContain("https://www.taxcalcbase.com/de/brutto-netto-rechner/leitfaden/");
    expect(urls).toContain("https://www.taxcalcbase.com/de/ust-rechner/");
    expect(urls).toContain("https://www.taxcalcbase.com/de/ust-rechner/leitfaden/");
    expect(urls).toContain("https://www.taxcalcbase.com/fr/");
    expect(urls).toContain("https://www.taxcalcbase.com/fr/salaire-brut-net/");
    expect(urls).toContain("https://www.taxcalcbase.com/fr/tva/");
    expect(urls).toContain("https://www.taxcalcbase.com/es/sueldo-neto/");
    expect(urls).toContain("https://www.taxcalcbase.com/es/iva/");
    expect(urls).toContain("https://www.taxcalcbase.com/es-mx/sueldo-neto/");
    expect(urls).toContain("https://www.taxcalcbase.com/es-mx/iva/");
    expect(urls).toContain("https://www.taxcalcbase.com/it/stipendio-netto/");
    expect(urls).toContain("https://www.taxcalcbase.com/it/iva/");
    expect(urls).toContain("https://www.taxcalcbase.com/nl/bruto-netto/");
    expect(urls).toContain("https://www.taxcalcbase.com/nl/btw/");
    expect(urls).toContain("https://www.taxcalcbase.com/pl/brutto-netto/");
    expect(urls).toContain("https://www.taxcalcbase.com/pl/vat/");
    expect(urls).toContain("https://www.taxcalcbase.com/ja/tedori/");
    expect(urls).toContain("https://www.taxcalcbase.com/ja/shohizei/");
  });

  it("emits reciprocal hreflang on clustered URLs", () => {
    const entries = sitemap();
    const byUrl = new Map(entries.map((entry) => [entry.url, entry]));

    for (const entry of entries) {
      const languages = entry.alternates?.languages;
      if (!languages) continue;
      for (const [lang, href] of Object.entries(languages)) {
        const target = byUrl.get(href);
        expect(target, `sitemap missing ${lang} ${href}`).toBeDefined();
        if (lang === "x-default") continue;
        const back = target?.alternates?.languages;
        expect(back).toBeDefined();
        expect(Object.values(back ?? {})).toContain(entry.url);
      }
    }
  });
});
