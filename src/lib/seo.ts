const BASE_URL = "https://taxcalcbase.com";

/**
 * Builds a canonical URL for a given path.
 * Ensures trailing slash for consistency with next.config.ts trailingSlash: true
 */
export function buildCanonical(path: string): string {
  // Ensure path starts with /
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  // Ensure trailing slash
  const withTrailingSlash = normalizedPath.endsWith("/") ? normalizedPath : `${normalizedPath}/`;
  return `${BASE_URL}${withTrailingSlash}`;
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