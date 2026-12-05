/**
 * Locale routing for static export. English URLs stay as they are.
 * /pt-br/ and /de/ are additive. To add French later:
 * 1. Append "fr" to LOCALES and fill LOCALE_PREFIX / LOCALE_HTML / LOCALE_OG / LOCALE_HREFLANG.
 * 2. Add src/app/(fr)/layout.tsx (html lang="fr") and pages under src/app/(fr)/fr/.
 * 3. Extend PAGE_CLUSTERS with fr paths. Missing locales are omitted from hreflang.
 */
export const LOCALES = ["en", "pt-BR", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_PREFIX: Record<Locale, string> = {
  en: "",
  "pt-BR": "/pt-br",
  de: "/de",
};

export const LOCALE_HTML: Record<Locale, string> = {
  en: "en",
  "pt-BR": "pt-BR",
  de: "de",
};

export const LOCALE_OG: Record<Locale, string> = {
  en: "en_US",
  "pt-BR": "pt_BR",
  de: "de_DE",
};

export const LOCALE_HREFLANG: Record<Locale | "x-default", string> = {
  en: "en",
  "pt-BR": "pt-BR",
  de: "de",
  "x-default": "x-default",
};

/** Path clusters that have reciprocal hreflang. Missing locales are omitted. */
export const PAGE_CLUSTERS: Array<{ id: string; pages: Partial<Record<Locale, string>> }> = [
  {
    id: "home",
    pages: { en: "/", "pt-BR": "/pt-br", de: "/de" },
  },
  {
    id: "br-salary",
    pages: {
      en: "/salary/salary-after-tax/brazil",
      "pt-BR": "/pt-br/salario-liquido",
    },
  },
  {
    id: "br-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/brazil/guide",
      "pt-BR": "/pt-br/salario-liquido/guia",
    },
  },
  {
    id: "br-icms",
    pages: {
      en: "/tax/vat-rates/brazil",
      "pt-BR": "/pt-br/icms",
    },
  },
  {
    id: "br-icms-guide",
    pages: {
      en: "/tax/vat-rates/brazil/guide",
      "pt-BR": "/pt-br/icms/guia",
    },
  },
  {
    id: "de-salary",
    pages: {
      en: "/salary/salary-after-tax/germany",
      de: "/de/brutto-netto-rechner",
    },
  },
  {
    id: "de-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/germany/guide",
      de: "/de/brutto-netto-rechner/leitfaden",
    },
  },
  {
    id: "de-ust",
    pages: {
      en: "/tax/vat-rates/germany",
      de: "/de/ust-rechner",
    },
  },
  {
    id: "de-ust-guide",
    pages: {
      en: "/tax/vat-rates/germany/guide",
      de: "/de/ust-rechner/leitfaden",
    },
  },
];

export function normalizePath(path: string): string {
  if (path === "" || path === "/") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

export function clusterForPath(path: string) {
  const normalized = normalizePath(path);
  return PAGE_CLUSTERS.find((cluster) =>
    Object.values(cluster.pages).some((page) => normalizePath(page) === normalized)
  );
}

export const LOCALIZED_PATHS = PAGE_CLUSTERS.flatMap((cluster) =>
  Object.values(cluster.pages)
);

export const GERMAN_STATES: Array<{
  code: string;
  name: string;
  churchTaxRate: 0.08 | 0.09;
}> = [
  { code: "BW", name: "Baden-Württemberg", churchTaxRate: 0.08 },
  { code: "BY", name: "Bayern", churchTaxRate: 0.08 },
  { code: "BE", name: "Berlin", churchTaxRate: 0.09 },
  { code: "BB", name: "Brandenburg", churchTaxRate: 0.09 },
  { code: "HB", name: "Bremen", churchTaxRate: 0.09 },
  { code: "HH", name: "Hamburg", churchTaxRate: 0.09 },
  { code: "HE", name: "Hessen", churchTaxRate: 0.09 },
  { code: "MV", name: "Mecklenburg-Vorpommern", churchTaxRate: 0.09 },
  { code: "NI", name: "Niedersachsen", churchTaxRate: 0.09 },
  { code: "NW", name: "Nordrhein-Westfalen", churchTaxRate: 0.09 },
  { code: "RP", name: "Rheinland-Pfalz", churchTaxRate: 0.09 },
  { code: "SL", name: "Saarland", churchTaxRate: 0.09 },
  { code: "SN", name: "Sachsen", churchTaxRate: 0.09 },
  { code: "ST", name: "Sachsen-Anhalt", churchTaxRate: 0.09 },
  { code: "SH", name: "Schleswig-Holstein", churchTaxRate: 0.09 },
  { code: "TH", name: "Thüringen", churchTaxRate: 0.09 },
];
