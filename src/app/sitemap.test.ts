import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";
import { SITEMAP_DATE_SAMPLES, sitemapLastmod } from "@/lib/sitemap-dates";
import { getCountryBySlug } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { getStateTaxBySlug } from "@/data/us-state-tax";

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

  it("sets lastmod from data dates, not a single build timestamp", () => {
    const entries = sitemap();
    for (const entry of entries) {
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
    const uk = getCountryBySlug("uk")!;
    const vatUk = vatRates.find((country) => country.slug === "uk")!;
    const california = getStateTaxBySlug("california")!;
    expect(sitemapLastmod("/salary/salary-after-tax/uk").toISOString()).toContain(
      uk.lastUpdated
    );
    expect(sitemapLastmod("/tax/vat-rates/uk").toISOString()).toContain(
      vatUk.lastUpdated
    );
    expect(sitemapLastmod("/salary/salary-after-tax/us/california").toISOString()).toContain(
      california.lastUpdated
    );
    expect(sitemapLastmod("/fr/salaire-brut-net").toISOString()).toBe(
      sitemapLastmod("/salary/salary-after-tax/france").toISOString()
    );
    expect(uk.lastUpdated).not.toBe(vatUk.lastUpdated);
    expect(SITEMAP_DATE_SAMPLES.latestCountry).not.toBe(
      SITEMAP_DATE_SAMPLES.latestVat
    );
    const days = new Set(
      entries.map((entry) =>
        (entry.lastModified as Date).toISOString().slice(0, 10)
      )
    );
    expect(days.size).toBeGreaterThan(1);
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
