import { describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots.txt", () => {
  const result = robots();

  it("points crawlers at the www sitemap", () => {
    expect(result.sitemap).toBe("https://www.taxcalcbase.com/sitemap.xml");
  });

  it("allows all crawlers and does not block Bingbot", () => {
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    expect(rules.some((rule) => rule.userAgent === "*" && rule.allow === "/")).toBe(
      true
    );
    const bing = rules.find((rule) => {
      const agent = rule.userAgent;
      return agent === "Bingbot" || (Array.isArray(agent) && agent.includes("Bingbot"));
    });
    expect(bing?.allow).toBe("/");
    expect(rules.some((rule) => rule.disallow)).toBe(false);
  });
});
