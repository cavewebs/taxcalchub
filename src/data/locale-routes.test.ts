import { describe, expect, it } from "vitest";
import { clusterForPath, GERMAN_STATES, PAGE_CLUSTERS } from "./locale-routes";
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
  });
});

describe("German church-tax Länder", () => {
  it("uses 8% in Baden-Württemberg and Bayern and 9% elsewhere", () => {
    expect(GERMAN_STATES.find((s) => s.code === "BW")?.churchTaxRate).toBe(0.08);
    expect(GERMAN_STATES.find((s) => s.code === "BY")?.churchTaxRate).toBe(0.08);
    expect(GERMAN_STATES.filter((s) => s.churchTaxRate === 0.09)).toHaveLength(14);
  });
});
