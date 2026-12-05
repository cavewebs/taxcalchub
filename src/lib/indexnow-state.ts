import { existsSync, readFileSync, writeFileSync } from "node:fs";
import {
  INDEXNOW_STATE_FILENAME,
  stateFromEntries,
  type IndexNowState,
  type SitemapEntry,
} from "./indexnow";

export { INDEXNOW_STATE_FILENAME };

export function loadIndexNowState(path: string): IndexNowState | null {
  if (!existsSync(path)) return null;
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8")) as IndexNowState;
    if (!parsed || typeof parsed !== "object" || !parsed.urls) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeIndexNowState(path: string, entries: SitemapEntry[]): void {
  writeFileSync(path, `${JSON.stringify(stateFromEntries(entries), null, 2)}\n`);
  const written = loadIndexNowState(path);
  if (!written || Object.keys(written.urls).length !== entries.length) {
    throw new Error(`IndexNow snapshot was not written to ${path}`);
  }
}

export function requireIndexNowStateFile(path: string): void {
  if (!existsSync(path)) {
    throw new Error(`IndexNow snapshot missing at ${path}`);
  }
  const body = readFileSync(path, "utf8");
  if (body.trim().length === 0) {
    throw new Error(`IndexNow snapshot at ${path} is empty`);
  }
}
