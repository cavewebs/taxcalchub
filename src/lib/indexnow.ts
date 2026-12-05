import { SITE_URL } from "@/lib/site";

/**
 * IndexNow key for www.taxcalcbase.com.
 * The same value is served at INDEXNOW_KEY_LOCATION (public/<key>.txt).
 * The key is meant to be public: it only proves we control the host.
 *
 * Protocol: https://www.indexnow.org/documentation
 */
export const INDEXNOW_KEY = "d7f51bbd9031008bfd13a9431c949c31";
export const INDEXNOW_HOST = new URL(SITE_URL).host;
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_BATCH_SIZE = 10_000;
export const INDEXNOW_SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
/** Non-dot filename so upload-artifact@v4+ will include it (hidden files are skipped). */
export const INDEXNOW_STATE_FILENAME = "indexnow-state.json";

export type SitemapEntry = { loc: string; lastmod: string | null };

export type IndexNowState = {
  urls: Record<string, string | null>;
};

export function parseSitemapXml(xml: string): SitemapEntry[] {
  const blocks = xml.match(/<url\b[^>]*>[\s\S]*?<\/url>/gi) ?? [];
  const entries: SitemapEntry[] = [];
  for (const block of blocks) {
    const loc = block.match(/<loc>\s*([^<]+?)\s*<\/loc>/i)?.[1]?.trim();
    if (!loc) continue;
    const lastmod =
      block.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/i)?.[1]?.trim() ?? null;
    entries.push({ loc, lastmod });
  }
  return entries;
}

export function diffSitemap(
  current: SitemapEntry[],
  previous: IndexNowState | null
): SitemapEntry[] {
  if (!previous) return current;
  return current.filter((entry) => {
    if (!(entry.loc in previous.urls)) return true;
    return previous.urls[entry.loc] !== entry.lastmod;
  });
}

export function stateFromEntries(entries: SitemapEntry[]): IndexNowState {
  const urls: Record<string, string | null> = {};
  for (const entry of entries) {
    urls[entry.loc] = entry.lastmod;
  }
  return { urls };
}

export function chunkUrls(urls: string[], size = INDEXNOW_BATCH_SIZE): string[][] {
  if (size <= 0) throw new Error("IndexNow batch size must be positive");
  const batches: string[][] = [];
  for (let i = 0; i < urls.length; i += size) {
    batches.push(urls.slice(i, i + size));
  }
  return batches;
}

export function indexNowPayload(urlList: string[]) {
  return {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
  };
}

export function describeIndexNowStatus(status: number): string {
  if (status === 200 || status === 202) return "accepted";
  if (status === 400) return "bad request";
  if (status === 403) return "key invalid";
  if (status === 422) return "host mismatch";
  if (status === 429) return "rate limited";
  return `http ${status}`;
}

export function isIndexNowSuccess(status: number): boolean {
  return status === 200 || status === 202;
}

/** Backoff after each 403 before the next POST. Persistent 403 then fails. */
export const INDEXNOW_403_BACKOFF_MS = [30_000, 60_000, 120_000] as const;

export function isIndexNowRetryable(status: number): boolean {
  return status === 403 || status === 429 || status >= 500;
}

/**
 * Delay before the next attempt after `failureIndex` failed POSTs (0-based).
 * 403 uses 30s / 60s / 120s. 429 and 5xx use 4s, 8s, 16s. null means stop.
 */
export function indexNowRetryDelayMs(
  status: number,
  failureIndex: number
): number | null {
  if (status === 403) {
    return INDEXNOW_403_BACKOFF_MS[failureIndex] ?? null;
  }
  if (status === 429 || status >= 500) {
    if (failureIndex >= 3) return null;
    return 4000 * 2 ** failureIndex;
  }
  return null;
}

export type IndexNowSubmitPlan =
  | { mode: "full"; urls: string[] }
  | { mode: "diff"; urls: string[] }
  | { mode: "seed"; urls: [] };

/**
 * With no previous snapshot, default is seed (treat the live sitemap as already
 * submitted). Use `full` to POST every URL. The first production run of #13
 * POSTed 275 URLs and got 403; a later manual POST succeeded, so a missing
 * snapshot must not mass-resubmit.
 */
export function planIndexNowSubmit(
  current: SitemapEntry[],
  previous: IndexNowState | null,
  full: boolean
): IndexNowSubmitPlan {
  if (full) {
    return { mode: "full", urls: current.map((entry) => entry.loc) };
  }
  if (!previous) {
    return { mode: "seed", urls: [] };
  }
  return {
    mode: "diff",
    urls: diffSitemap(current, previous).map((entry) => entry.loc),
  };
}
