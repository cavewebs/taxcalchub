import { describe, expect, it } from "vitest";
import { clusterForPath, GERMAN_STATES, LOCALES, PAGE_CLUSTERS } from "./locale-routes";
import { LOCALE_SITES } from "./locale-sites";
import { buildCanonical, hreflangMapForPath } from "@/lib/seo";

describe("PAGE_CLUSTERS hreflang", () => {
  it("keeps English URLs without a locale prefix", () => {
    expect(PAGE_CLUSTERS.find((c) => c.id === "home")?.pages.en).toBe("/");
    expect(
      PAGE_CLUSTERS.find((c) => c.id === "br-salary")?.pages.en
    ).toBe("/salary/salary-after-tax/brazil");
  });

  it("lists every alternate as reciprocal, including x-default", () => {
    const maps = new Map<string, Record<string, string>>();
    for (const cluster of PAGE_CLUSTERS) {
      for (const path of Object.values(cluster.pages)) {
        const map = hreflangMapForPath(path);
        expect(map).toBeDefined();
        maps.set(buildCanonical(path), map!);
      }
    }

    for (const [url, languages] of maps) {
      for (const [lang, href] of Object.entries(languages)) {
        if (lang === "x-default") {
          expect(maps.has(href)).toBe(true);
          continue;
        }
        const other = maps.get(href);
        expect(other, `${url} points at missing ${lang} ${href}`).toBeDefined();
        const back = Object.entries(other!).find(([, value]) => value === url);
        expect(back, `${href} must point back to ${url}`).toBeDefined();
      }
    }
  });

  it("resolves clusters from trailing-slash paths", () => {
    expect(clusterForPath("/pt-br/salario-liquido/")?.id).toBe("br-salary");
    expect(clusterForPath("/de/brutto-netto-rechner")?.id).toBe("de-salary");
    expect(clusterForPath("/fr/salaire-brut-net/")?.id).toBe("fr-salary");
    expect(clusterForPath("/es-mx/sueldo-neto")?.id).toBe("mx-salary");
    expect(clusterForPath("/ja/tedori/")?.id).toBe("ja-salary");
  });

  it("keeps Spain and Mexico in separate hreflang clusters", () => {
    const spain = hreflangMapForPath("/es/sueldo-neto");
    const mexico = hreflangMapForPath("/es-mx/sueldo-neto");
    expect(spain).toMatchObject({
      en: "https://www.taxcalcbase.com/salary/salary-after-tax/spain/",
      "es-ES": "https://www.taxcalcbase.com/es/sueldo-neto/",
    });
    expect(spain).not.toHaveProperty("es-MX");
    expect(mexico).toMatchObject({
      en: "https://www.taxcalcbase.com/salary/salary-after-tax/mexico/",
      "es-MX": "https://www.taxcalcbase.com/es-mx/sueldo-neto/",
    });
    expect(mexico).not.toHaveProperty("es-ES");
  });

  it("does not ship Swiss French or Quebec as live locales", () => {
    expect(LOCALES).not.toContain("fr-CH");
    expect(LOCALES).not.toContain("fr-CA");
    expect(PAGE_CLUSTERS.flatMap((cluster) => Object.values(cluster.pages))).not.toEqual(
      expect.arrayContaining(["/fr-ch", "/fr-ca"])
    );
  });

  it("points every new-locale site path at a cluster", () => {
    for (const site of Object.values(LOCALE_SITES)) {
      expect(clusterForPath(site.paths.home)?.id).toBe("home");
      expect(clusterForPath(site.paths.salary)).toBeDefined();
      expect(clusterForPath(site.paths.salaryGuide)).toBeDefined();
      expect(clusterForPath(site.paths.vat)).toBeDefined();
      expect(clusterForPath(site.paths.vatGuide)).toBeDefined();
    }
  });
});

describe("German church-tax Länder", () => {
  it("uses 8% in Baden-Württemberg and Bayern and 9% elsewhere", () => {
    expect(GERMAN_STATES.find((s) => s.code === "BW")?.churchTaxRate).toBe(0.08);
    expect(GERMAN_STATES.find((s) => s.code === "BY")?.churchTaxRate).toBe(0.08);
    expect(GERMAN_STATES.filter((s) => s.churchTaxRate === 0.09)).toHaveLength(14);
  });
});
