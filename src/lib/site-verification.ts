import type { Metadata } from "next";

/**
 * Webmaster verification tags. Values come from optional NEXT_PUBLIC_* env
 * vars at build time (static export). Empty / unset vars omit the tag.
 *
 * - NEXT_PUBLIC_BING_SITE_VERIFICATION → meta name="msvalidate.01"
 * - NEXT_PUBLIC_YANDEX_VERIFICATION → meta name="yandex-verification"
 * - NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION → meta name="google-site-verification"
 */
export function siteVerificationTags(
  env: NodeJS.ProcessEnv = process.env
): Array<{ name: string; content: string }> {
  const tags: Array<{ name: string; content: string }> = [];
  const google = env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const yandex = env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim();
  const bing = env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  if (google) tags.push({ name: "google-site-verification", content: google });
  if (yandex) tags.push({ name: "yandex-verification", content: yandex });
  if (bing) tags.push({ name: "msvalidate.01", content: bing });
  return tags;
}

export function siteVerificationMetadata(
  env: NodeJS.ProcessEnv = process.env
): Pick<Metadata, "verification"> {
  const google = env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const yandex = env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim();
  const bing = env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  if (!google && !yandex && !bing) return {};
  return {
    verification: {
      ...(google ? { google } : {}),
      ...(yandex ? { yandex } : {}),
      ...(bing ? { other: { "msvalidate.01": bing } } : {}),
    },
  };
}
