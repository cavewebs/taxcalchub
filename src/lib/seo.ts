import type { Metadata } from "next";
import { clusterForPath, LOCALE_HREFLANG, type Locale } from "@/data/locale-routes";
import { SITE_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Builds a canonical URL for a given path.
 * Uses the www host and a trailing slash to match next.config.ts trailingSlash: true.
 */
export function buildCanonical(path: string): string {
  if (path === "" || path === "/") return `${SITE_URL}/`;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const withTrailingSlash = normalizedPath.endsWith("/")
    ? normalizedPath
    : `${normalizedPath}/`;
  return `${SITE_URL}${withTrailingSlash}`;
}

const SHORT_COUNTRY_NAMES: Record<string, string> = {
  uk: "UK",
  us: "US",
};

/** Year-stamped title for a country salary calculator. Kept under 60 chars. */
export function countrySalaryTitle(country: {
  slug: string;
  name: string;
  taxYear: string;
}): string {
  const name = SHORT_COUNTRY_NAMES[country.slug] ?? country.name;
  const taxYear = country.taxYear.replace(/^(\d{4})-(\d{2})$/, "$1/$2");
  return `${name} Salary After Tax Calculator ${taxYear}`;
}

export function hreflangMapForPath(path: string): Record<string, string> | undefined {
  const cluster = clusterForPath(path);
  if (!cluster) return undefined;
  const languages: Record<string, string> = {};
  for (const [locale, page] of Object.entries(cluster.pages) as Array<[Locale, string]>) {
    languages[LOCALE_HREFLANG[locale]] = buildCanonical(page);
  }
  const english = cluster.pages.en;
  if (english) {
    languages["x-default"] = buildCanonical(english);
  }
  return languages;
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  locale,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  locale?: string;
}): Metadata {
  const url = buildCanonical(path);
  const languages = hreflangMapForPath(path);
  const ogImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} – free salary, tax and freelance calculators`,
  };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      ...(locale ? { locale } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

/**
 * Builds BreadcrumbList JSON-LD schema.org markup.
 * Items should be in order from home to current page.
 * The last item (current page) should not have an href.
 */
export function buildBreadcrumbList(
  items: Array<{ label: string; href?: string }>
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: buildCanonical(item.href) } : {}),
    })),
  };
}

/**
 * Builds WebApplication JSON-LD for calculator pages.
 */
export function buildWebApplicationSchema(
  name: string,
  description: string,
  url: string,
  applicationCategory: "BusinessApplication" | "FinanceApplication" = "FinanceApplication"
): object {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url,
    applicationCategory,
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };
}

export function buildOrganizationSchema(): object {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: SITE_EMAIL,
    description:
      "Free in-browser salary, VAT, sales tax and freelance calculators. Rates are taken from published tax-authority figures and shown with the tax year and source on every result.",
  };
}
