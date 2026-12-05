import { describe, expect, it } from "vitest";
import {
  formatLocaleMoney,
  formatLocaleNumber,
  formatLocalePercent,
} from "./i18n-format";

describe("locale number formatting", () => {
  it("formats Brazilian Portuguese with a decimal comma", () => {
    expect(formatLocaleNumber(1234.56, "pt-BR")).toBe("1.234,56");
    expect(formatLocaleMoney(1234.56, "pt-BR", "BRL")).toMatch(/1\.234,56/);
    expect(formatLocaleMoney(1234.56, "pt-BR", "BRL")).toMatch(/R\$/);
  });

  it("formats German with a decimal comma and euro", () => {
    expect(formatLocaleNumber(1234.56, "de")).toBe("1.234,56");
    const money = formatLocaleMoney(1234.56, "de", "EUR");
    expect(money).toMatch(/1\.234,56/);
    expect(money).toMatch(/€/);
  });

  it("keeps English thousands as a comma", () => {
    expect(formatLocaleNumber(1234.56, "en")).toBe("1,234.56");
  });

  it("formats percents with a decimal comma", () => {
    expect(formatLocalePercent(17, "pt-BR")).toMatch(/17,0/);
    expect(formatLocalePercent(19, "de")).toMatch(/19,0/);
    expect(formatLocalePercent(17, "en")).toMatch(/17.0/);
  });

  it.each(["fr", "es-ES", "it", "nl", "pl"] as const)(
    "formats %s with a decimal comma",
    (locale) => {
      const number = formatLocaleNumber(1234.56, locale);
      expect(number).toMatch(/234,56$/);
      expect(number).not.toMatch(/1,234\.56/);
      expect(formatLocalePercent(20, locale)).toMatch(/20,0/);
    }
  );

  it("formats Mexican Spanish with a decimal point and peso", () => {
    expect(formatLocaleNumber(1234.56, "es-MX")).toBe("1,234.56");
    const money = formatLocaleMoney(1234.56, "es-MX", "MXN");
    expect(money).toMatch(/1,234.56/);
  });

  it("formats Japanese yen without fraction digits", () => {
    expect(formatLocaleNumber(1234.56, "ja")).toBe("1,234.56");
    expect(formatLocaleMoney(400000, "ja", "JPY")).toMatch(/400,000/);
    expect(formatLocaleMoney(400000, "ja", "JPY")).not.toMatch(/400,000\./);
    expect(formatLocalePercent(10, "ja")).toMatch(/10.0/);
  });
});
