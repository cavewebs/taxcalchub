"use client";

import { useEffect, useRef } from "react";

/**
 * Reflects calculator inputs in the URL so a result can be bookmarked or
 * shared (a product promise the old submit-only forms could not keep).
 * Uses replaceState, so typing does not fill the back history.
 */
export function useShareQuery(query: string) {
  useEffect(() => {
    const url = new URL(window.location.href);
    url.search = query;
    window.history.replaceState(null, "", url.toString());
  }, [query]);
}

/**
 * Applies query values once after hydration. Reading window during render
 * would mismatch the statically exported HTML, so this runs in an effect.
 */
export function useQueryDefaults(apply: (params: URLSearchParams) => void) {
  const applyRef = useRef(apply);

  useEffect(() => {
    applyRef.current = apply;
  });

  useEffect(() => {
    applyRef.current(new URLSearchParams(window.location.search));
  }, []);
}

export function finiteNumber(value: string | null): number | null {
  if (value === null || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function buildQuery(values: Record<string, string | number>): string {
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    params.set(key, String(value));
  });
  return params.toString();
}
