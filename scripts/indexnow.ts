import { existsSync, readFileSync, writeFileSync } from "node:fs";
import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_SITEMAP_URL,
  chunkUrls,
  describeIndexNowStatus,
  diffSitemap,
  indexNowPayload,
  isIndexNowRetryable,
  isIndexNowSuccess,
  parseSitemapXml,
  stateFromEntries,
  type IndexNowState,
  type SitemapEntry,
} from "../src/lib/indexnow";

const STATE_PATH = process.env.INDEXNOW_STATE_PATH ?? ".indexnow-state.json";
const KEY_RETRIES = 6;
const KEY_RETRY_MS = 10_000;
const SUBMIT_RETRIES = 4;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseArgs(argv: string[]): { full: boolean } {
  return { full: argv.includes("--full") };
}

function loadState(path: string): IndexNowState | null {
  if (!existsSync(path)) return null;
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8")) as IndexNowState;
    if (!parsed || typeof parsed !== "object" || !parsed.urls) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveState(path: string, state: IndexNowState): void {
  writeFileSync(path, `${JSON.stringify(state, null, 2)}\n`);
}

async function fetchText(url: string): Promise<{ status: number; body: string }> {
  const response = await fetch(url, {
    headers: { "user-agent": "TaxCalcBase-IndexNow/1.0" },
    redirect: "follow",
  });
  const body = await response.text();
  return { status: response.status, body };
}

async function verifyKeyFile(): Promise<void> {
  for (let attempt = 1; attempt <= KEY_RETRIES; attempt += 1) {
    const { status, body } = await fetchText(INDEXNOW_KEY_LOCATION);
    const matches = body.trim() === INDEXNOW_KEY;
    console.log(
      `Key file ${INDEXNOW_KEY_LOCATION} → ${status}${matches ? " (key matches)" : ""}`
    );
    if (status === 200 && matches) return;
    if (attempt === KEY_RETRIES) {
      throw new Error(
        `IndexNow key file is not live (HTTP ${status}). Deploy public/${INDEXNOW_KEY}.txt to production first.`
      );
    }
    console.log(`Waiting ${KEY_RETRY_MS / 1000}s before retry ${attempt + 1}/${KEY_RETRIES}`);
    await sleep(KEY_RETRY_MS);
  }
}

async function submitBatch(urlList: string[]): Promise<number> {
  let delay = 4000;
  let lastStatus = 0;
  for (let attempt = 1; attempt <= SUBMIT_RETRIES; attempt += 1) {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "content-type": "application/json; charset=utf-8",
        "user-agent": "TaxCalcBase-IndexNow/1.0",
      },
      body: JSON.stringify(indexNowPayload(urlList)),
    });
    lastStatus = response.status;
    const note = describeIndexNowStatus(lastStatus);
    console.log(
      `POST ${INDEXNOW_ENDPOINT} (${urlList.length} URLs) → ${lastStatus} ${note}`
    );
    if (isIndexNowSuccess(lastStatus)) return lastStatus;
    if (lastStatus === 403 || lastStatus === 422) {
      throw new Error(`IndexNow rejected the request: ${note} (${lastStatus})`);
    }
    if (isIndexNowRetryable(lastStatus) && attempt < SUBMIT_RETRIES) {
      console.log(`Backing off ${delay / 1000}s (429/5xx)`);
      await sleep(delay);
      delay *= 2;
      continue;
    }
    throw new Error(`IndexNow submit failed: ${note} (${lastStatus})`);
  }
  throw new Error(`IndexNow submit failed: ${lastStatus}`);
}

async function main(): Promise<void> {
  const { full } = parseArgs(process.argv.slice(2));
  await verifyKeyFile();

  const sitemap = await fetchText(INDEXNOW_SITEMAP_URL);
  if (sitemap.status !== 200) {
    throw new Error(`Live sitemap ${INDEXNOW_SITEMAP_URL} → HTTP ${sitemap.status}`);
  }
  const current = parseSitemapXml(sitemap.body);
  if (current.length === 0) {
    throw new Error("Live sitemap parsed to zero URLs");
  }
  console.log(`Sitemap ${INDEXNOW_SITEMAP_URL}: ${current.length} URLs`);

  const previous = full ? null : loadState(STATE_PATH);
  const changed: SitemapEntry[] = full ? current : diffSitemap(current, previous);
  const urls = changed.map((entry) => entry.loc);

  if (urls.length === 0) {
    console.log("No new or changed URLs; nothing to submit.");
    saveState(STATE_PATH, stateFromEntries(current));
    return;
  }

  console.log(
    full
      ? `Full submit of ${urls.length} URLs`
      : `Submitting ${urls.length} new/changed URLs`
  );

  for (const batch of chunkUrls(urls)) {
    await submitBatch(batch);
  }

  saveState(STATE_PATH, stateFromEntries(current));
  console.log(`Wrote snapshot to ${STATE_PATH}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
});
