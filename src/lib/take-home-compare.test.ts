import { describe, expect, it } from "vitest";
import { getCountryBySlug } from "@/data/countries";
import { convertAmount, FX_DATE, FX_PER_EUR } from "@/data/fx-rates";
import { calculateSalaryBreakdown } from "@/lib/salary";
import { getLocationById } from "@/lib/compare-locations";
import {
  COMPARE_QUERY_DEFAULTS,
  compareTakeHome,
  moveStart,
  parseCompareQuery,
  serializeCompareQuery,
} from "@/lib/take-home-compare";

describe("parseCompareQuery", () => {
  it("uses defaults when the query is empty", () => {
    expect(parseCompareQuery("")).toEqual(COMPARE_QUERY_DEFAULTS);
    expect(parseCompareQuery(new URLSearchParams())).toEqual(COMPARE_QUERY_DEFAULTS);
  });

  it("parses the owner example URL", () => {
    const parsed = parseCompareQuery("?salary=80000&cur=USD&from=us-al&to=us-ny,us-dc");
    expect(parsed).toEqual({
      salary: 80000,
      currency: "USD",
      from: "us-al",
      to: ["us-ny", "us-dc"],
    });
  });

  it("treats an empty to= list as no comparison locations", () => {
    const parsed = parseCompareQuery("salary=50000&cur=EUR&from=germany&to=");
    expect(parsed.from).toBe("germany");
    expect(parsed.to).toEqual([]);
    expect(parsed.currency).toBe("EUR");
    expect(parsed.salary).toBe(50000);
  });

  it("canonicalises aliases and drops the starting location from to", () => {
    const parsed = parseCompareQuery(
      "salary=80000&cur=USD&from=us-new-york&to=us-ny,us-dc,alabama"
    );
    expect(parsed.from).toBe("us-ny");
    expect(parsed.to).toEqual(["us-dc", "us-al"]);
  });

  it("falls back when from or currency is unknown", () => {
    const parsed = parseCompareQuery("salary=abc&cur=XYZ&from=atlantis&to=mars");
    expect(parsed.salary).toBe(COMPARE_QUERY_DEFAULTS.salary);
    expect(parsed.currency).toBe(COMPARE_QUERY_DEFAULTS.currency);
    expect(parsed.from).toBe(COMPARE_QUERY_DEFAULTS.from);
    expect(parsed.to).toEqual([]);
  });

  it("round-trips through serializeCompareQuery", () => {
    const input = {
      salary: 60000,
      currency: "EUR",
      from: "germany",
      to: ["france", "uk"],
    };
    expect(parseCompareQuery(serializeCompareQuery(input))).toEqual(input);
  });

  it("keeps the previous start when the starting location changes", () => {
    const moved = moveStart(
      { salary: 80000, currency: "USD", from: "us-al", to: ["us-ny", "us-dc"] },
      "us-ny"
    );
    expect(moved.from).toBe("us-ny");
    expect(moved.to).toEqual(["us-al", "us-dc"]);
  });

  it("caps comparison locations at eight", () => {
    const many = [
      "us-ny",
      "us-dc",
      "us-tx",
      "us-ca",
      "us-fl",
      "uk",
      "germany",
      "france",
      "ireland",
      "spain",
    ];
    const parsed = parseCompareQuery(`from=us-al&to=${many.join(",")}`);
    expect(parsed.to).toHaveLength(8);
    expect(parsed.to).not.toContain("spain");
  });
});

describe("ECB FX table", () => {
  it("converts through the euro using the 4 December 2026 rates", () => {
    expect(FX_DATE).toBe("2026-12-04");
    expect(FX_PER_EUR.USD).toBe(1.0801);
    expect(FX_PER_EUR.GBP).toBe(0.83413);
    expect(convertAmount(100, "EUR", "USD")).toBeCloseTo(108.01, 6);
    expect(convertAmount(108.01, "USD", "EUR")).toBeCloseTo(100, 6);
    expect(convertAmount(100, "GBP", "EUR")).toBeCloseTo(100 / 0.83413, 6);
  });
});

describe("getLocationById", () => {
  it("resolves US abbreviations, DC, and countries", () => {
    expect(getLocationById("us-al")?.shortLabel).toBe("Alabama");
    expect(getLocationById("us-dc")?.shortLabel).toBe("District of Columbia");
    expect(getLocationById("germany")?.currency).toBe("EUR");
    expect(getLocationById("ca-on")?.provinceCode).toBe("ON");
  });
});

describe("compareTakeHome", () => {
  it("reuses calculateSalaryBreakdown for a US state", () => {
    const comparison = compareTakeHome({
      salary: 80000,
      currency: "USD",
      from: "us-tx",
      to: ["us-al"],
    });
    const us = getCountryBySlug("us")!;
    const texas = calculateSalaryBreakdown(us, 80000, { stateCode: "texas" });
    const alabama = calculateSalaryBreakdown(us, 80000, { stateCode: "alabama" });

    expect(comparison.start.local.net).toBeCloseTo(texas.net, 6);
    expect(comparison.rows[1]?.local.net).toBeCloseTo(alabama.net, 6);
    expect(alabama.stateTax ?? 0).toBeGreaterThan(texas.stateTax ?? 0);
    expect(comparison.rows[1]?.display.net).toBeLessThan(comparison.start.display.net);
    expect(comparison.bestId).toBe("us-tx");
    expect(comparison.rows[0]?.isStart).toBe(true);
    expect(comparison.rows[0]?.isBest).toBe(true);
    expect(comparison.rows[1]?.diffVsStart).toBeLessThan(0);
  });

  it("mixes a US state with a country and converts through ECB rates", () => {
    const comparison = compareTakeHome({
      salary: 80000,
      currency: "USD",
      from: "us-al",
      to: ["germany"],
    });
    const germany = getCountryBySlug("germany")!;
    const localGross = convertAmount(80000, "USD", "EUR");
    const breakdown = calculateSalaryBreakdown(germany, localGross);
    const germanyRow = comparison.rows.find((row) => row.location.id === "germany");

    expect(germanyRow).toBeDefined();
    expect(germanyRow?.local.gross).toBeCloseTo(localGross, 6);
    expect(germanyRow?.local.net).toBeCloseTo(breakdown.net, 6);
    expect(germanyRow?.display.net).toBeCloseTo(
      convertAmount(breakdown.net, "EUR", "USD"),
      6
    );
    expect(germanyRow?.location.caveats.length).toBeGreaterThan(0);
  });

  it("models NYC and Yonkers as New York local options", () => {
    const ny = getLocationById("us-ny")!;
    expect(ny.caveats.some((note) => /NYC|Yonkers/i.test(note))).toBe(true);
    expect(getLocationById("us-ny-nyc")?.usLocal).toBe("nyc");
    expect(getLocationById("us-ny-yonkers")?.usLocal).toBe("yonkers");
  });

  it("includes NYC local tax in compare income tax so net adds up", () => {
    const comparison = compareTakeHome({
      salary: 80000,
      currency: "USD",
      from: "us-ny",
      to: ["us-ny-nyc"],
    });
    const nyc = comparison.rows.find((row) => row.location.id === "us-ny-nyc")!;
    expect(nyc.local.incomeTax).toBeGreaterThan(comparison.start.local.incomeTax);
    expect(nyc.local.net).toBeCloseTo(nyc.local.gross - nyc.local.totalDeductions, 6);
  });

  it("labels Quebec social contributions as QPP, QPIP and EI", () => {
    const comparison = compareTakeHome({
      salary: 80000,
      currency: "CAD",
      from: "ca-qc",
      to: ["ca-on"],
    });
    expect(comparison.start.socialLabel).toBe("QPP, QPIP & EI");
    expect(comparison.rows[1]?.socialLabel).toBe("CPP & EI Contributions");
  });

  it("highlights the highest converted net among mixed currencies", () => {
    const comparison = compareTakeHome({
      salary: 50000,
      currency: "GBP",
      from: "uk",
      to: ["france", "germany"],
    });
    const nets = comparison.rows.map((row) => row.display.net);
    const best = Math.max(...nets);
    const winners = comparison.rows.filter((row) => row.isBest);
    expect(winners.length).toBeGreaterThanOrEqual(1);
    expect(winners.every((row) => row.display.net === best)).toBe(true);
    expect(comparison.rows.every((row) => row.display.gross)).toBeTruthy();
  });
});
