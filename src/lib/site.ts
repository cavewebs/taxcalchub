/**
 * Canonical site origin. Every sitemap entry, canonical, Open Graph URL,
 * robots.txt sitemap line and JSON-LD URL should be built from this value.
 *
 * Override with NEXT_PUBLIC_SITE_URL if the site is ever served from another host.
 * Do not add a code-level apex→www redirect: Vercel already redirects at the
 * domain layer, and a second hop would fight that setting.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.taxcalcbase.com"
).replace(/\/$/, "");

export const SITE_NAME = "TaxCalcBase";
export const SITE_EMAIL = "privacy@taxcalcbase.com";
