import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  INDEXNOW_BATCH_SIZE,
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_STATE_FILENAME,
  chunkUrls,
  describeIndexNowStatus,
  diffSitemap,
  INDEXNOW_403_BACKOFF_MS,
  indexNowPayload,
  indexNowRetryDelayMs,
  isIndexNowRetryable,
  isIndexNowSuccess,
  parseSitemapXml,
  planIndexNowSubmit,
  stateFromEntries,
} from "./indexnow";
import {
  loadIndexNowState,
  requireIndexNowStateFile,
  writeIndexNowState,
} from "./indexnow-state";

describe("IndexNow key", () => {
  it("is 32 hex characters and matches the public key file", () => {
    expect(INDEXNOW_KEY).toMatch(/^[0-9a-f]{32}$/);
    expect(INDEXNOW_HOST).toBe("www.taxcalcbase.com");
    expect(INDEXNOW_KEY_LOCATION).toBe(
      `https://www.taxcalcbase.com/${INDEXNOW_KEY}.txt`
    );
    const file = readFileSync(`public/${INDEXNOW_KEY}.txt`, "utf8").trim();
    expect(file).toBe(INDEXNOW_KEY);
  });
});

describe("parseSitemapXml", () => {
  it("reads loc and lastmod from a urlset", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset>
        <url>
          <loc>https://www.taxcalcbase.com/</loc>
          <lastmod>2026-12-05T00:00:00.000Z</lastmod>
        </url>
        <url>
          <loc>https://www.taxcalcbase.com/about/</loc>
        </url>
      </urlset>`;
    expect(parseSitemapXml(xml)).toEqual([
      { loc: "https://www.taxcalcbase.com/", lastmod: "2026-12-05T00:00:00.000Z" },
      { loc: "https://www.taxcalcbase.com/about/", lastmod: null },
    ]);
  });
});

describe("diffSitemap", () => {
  const current = [
    { loc: "https://www.taxcalcbase.com/", lastmod: "2026-12-05" },
    { loc: "https://www.taxcalcbase.com/uk/", lastmod: "2026-12-05" },
    { loc: "https://www.taxcalcbase.com/new/", lastmod: "2026-12-05" },
  ];

  it("returns every URL when there is no previous snapshot", () => {
    expect(diffSitemap(current, null)).toEqual(current);
  });

  it("returns new URLs and URLs whose lastmod changed", () => {
    const previous = stateFromEntries([
      { loc: "https://www.taxcalcbase.com/", lastmod: "2026-12-05" },
      { loc: "https://www.taxcalcbase.com/uk/", lastmod: "2026-01-15" },
    ]);
    expect(diffSitemap(current, previous).map((entry) => entry.loc)).toEqual([
      "https://www.taxcalcbase.com/uk/",
      "https://www.taxcalcbase.com/new/",
    ]);
  });
});

describe("IndexNow payload and batches", () => {
  it("caps batches at 10,000 URLs", () => {
    expect(INDEXNOW_BATCH_SIZE).toBe(10_000);
    const urls = Array.from({ length: 10_001 }, (_, i) => `https://example.com/${i}`);
    const batches = chunkUrls(urls);
    expect(batches).toHaveLength(2);
    expect(batches[0]).toHaveLength(10_000);
    expect(batches[1]).toHaveLength(1);
  });

  it("includes host, key, keyLocation and urlList", () => {
    const payload = indexNowPayload(["https://www.taxcalcbase.com/about/"]);
    expect(payload).toEqual({
      host: "www.taxcalcbase.com",
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: ["https://www.taxcalcbase.com/about/"],
    });
  });

  it("treats 200 and 202 as success and labels 403/422/429", () => {
    expect(isIndexNowSuccess(200)).toBe(true);
    expect(isIndexNowSuccess(202)).toBe(true);
    expect(isIndexNowSuccess(403)).toBe(false);
    expect(describeIndexNowStatus(403)).toBe("key invalid");
    expect(describeIndexNowStatus(422)).toBe("host mismatch");
    expect(describeIndexNowStatus(429)).toBe("rate limited");
  });
});

describe("IndexNow retries", () => {
  it("retries 403 at 30s, 60s, 120s then stops", () => {
    expect(INDEXNOW_403_BACKOFF_MS).toEqual([30_000, 60_000, 120_000]);
    expect(isIndexNowRetryable(403)).toBe(true);
    expect(indexNowRetryDelayMs(403, 0)).toBe(30_000);
    expect(indexNowRetryDelayMs(403, 1)).toBe(60_000);
    expect(indexNowRetryDelayMs(403, 2)).toBe(120_000);
    expect(indexNowRetryDelayMs(403, 3)).toBeNull();
  });

  it("does not retry 422 host mismatch", () => {
    expect(indexNowRetryDelayMs(422, 0)).toBeNull();
  });

  it("retries 429 at 4s, 8s, 16s then stops", () => {
    expect(indexNowRetryDelayMs(429, 0)).toBe(4000);
    expect(indexNowRetryDelayMs(429, 1)).toBe(8000);
    expect(indexNowRetryDelayMs(429, 2)).toBe(16000);
    expect(indexNowRetryDelayMs(429, 3)).toBeNull();
  });
});

describe("planIndexNowSubmit", () => {
  const current = [
    { loc: "https://www.taxcalcbase.com/", lastmod: "2026-12-05" },
    { loc: "https://www.taxcalcbase.com/about/", lastmod: "2026-01-01" },
  ];

  it("seeds the live sitemap when there is no snapshot (no mass resubmit)", () => {
    expect(planIndexNowSubmit(current, null, false)).toEqual({
      mode: "seed",
      urls: [],
    });
  });

  it("submits every URL only when full is set", () => {
    const plan = planIndexNowSubmit(current, null, true);
    expect(plan.mode).toBe("full");
    expect(plan.urls).toEqual([
      "https://www.taxcalcbase.com/",
      "https://www.taxcalcbase.com/about/",
    ]);
  });

  it("diffs against a previous snapshot", () => {
    const previous = stateFromEntries([
      { loc: "https://www.taxcalcbase.com/", lastmod: "2026-12-05" },
    ]);
    const plan = planIndexNowSubmit(current, previous, false);
    expect(plan).toEqual({
      mode: "diff",
      urls: ["https://www.taxcalcbase.com/about/"],
    });
  });
});

describe("IndexNow snapshot file", () => {
  it("uses a non-hidden filename so upload-artifact will include it", () => {
    expect(INDEXNOW_STATE_FILENAME).toBe("indexnow-state.json");
    expect(INDEXNOW_STATE_FILENAME.startsWith(".")).toBe(false);
  });

  it("seed writes state; a later lastmod change submits 1 URL", () => {
    const dir = mkdtempSync(join(tmpdir(), "indexnow-"));
    const path = join(dir, INDEXNOW_STATE_FILENAME);
    try {
      const current = [
        { loc: "https://www.taxcalcbase.com/", lastmod: "2026-12-05" },
        { loc: "https://www.taxcalcbase.com/about/", lastmod: "2026-01-01" },
      ];
      expect(planIndexNowSubmit(current, loadIndexNowState(path), false)).toEqual({
        mode: "seed",
        urls: [],
      });
      writeIndexNowState(path, current);
      expect(existsSync(path)).toBe(true);
      requireIndexNowStateFile(path);

      const loaded = loadIndexNowState(path);
      expect(loaded?.urls["https://www.taxcalcbase.com/"]).toBe("2026-12-05");
      expect(planIndexNowSubmit(current, loaded, false)).toEqual({
        mode: "diff",
        urls: [],
      });

      const next = [
        { loc: "https://www.taxcalcbase.com/", lastmod: "2026-12-06" },
        { loc: "https://www.taxcalcbase.com/about/", lastmod: "2026-01-01" },
      ];
      expect(planIndexNowSubmit(next, loaded, false)).toEqual({
        mode: "diff",
        urls: ["https://www.taxcalcbase.com/"],
      });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("fails loudly when the snapshot file is missing", () => {
    expect(() => requireIndexNowStateFile("/tmp/indexnow-missing-state.json")).toThrow(
      /missing/
    );
  });
});
