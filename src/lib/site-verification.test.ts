import { describe, expect, it } from "vitest";
import {
  siteVerificationMetadata,
  siteVerificationTags,
} from "./site-verification";

describe("site verification tags", () => {
  it("omits tags when env vars are empty", () => {
    const env = {
      NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: "",
      NEXT_PUBLIC_YANDEX_VERIFICATION: "  ",
    } as NodeJS.ProcessEnv;
    expect(siteVerificationTags(env)).toEqual([]);
    expect(siteVerificationMetadata(env)).toEqual({});
  });

  it("emits Bing, Yandex and Google meta names when set", () => {
    const env = {
      NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: "google-token",
      NEXT_PUBLIC_YANDEX_VERIFICATION: "yandex-token",
      NEXT_PUBLIC_BING_SITE_VERIFICATION: "bing-token",
    } as NodeJS.ProcessEnv;
    expect(siteVerificationTags(env)).toEqual([
      { name: "google-site-verification", content: "google-token" },
      { name: "yandex-verification", content: "yandex-token" },
      { name: "msvalidate.01", content: "bing-token" },
    ]);
    expect(siteVerificationMetadata(env)).toEqual({
      verification: {
        google: "google-token",
        yandex: "yandex-token",
        other: { "msvalidate.01": "bing-token" },
      },
    });
  });
});
