/**
 * Locale routing for static export. English URLs stay as they are.
 * /pt-br/, /de/, /fr/, /es/, /es-mx/, /it/, /nl/, /pl/ and /ja/ are additive.
 *
 * French Swiss (fr-CH) and Quebec (fr-CA) are not shipped yet:
 * add prefixes /fr-ch and /fr-ca, html lang fr-CH / fr-CA, and clusters.
 * Held back because the Swiss scale is a Zurich approximation (not Form 58c
 * + canton). Quebec payroll in the English Canada calculator now uses QPP/QPIP;
 * a dedicated /fr-ca locale is still not shipped.
 */
export const LOCALES = [
  "en",
  "pt-BR",
  "de",
  "fr",
  "es-ES",
  "es-MX",
  "it",
  "nl",
  "pl",
  "ja",
] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_PREFIX: Record<Locale, string> = {
  en: "",
  "pt-BR": "/pt-br",
  de: "/de",
  fr: "/fr",
  "es-ES": "/es",
  "es-MX": "/es-mx",
  it: "/it",
  nl: "/nl",
  pl: "/pl",
  ja: "/ja",
};

export const LOCALE_HTML: Record<Locale, string> = {
  en: "en",
  "pt-BR": "pt-BR",
  de: "de",
  fr: "fr",
  "es-ES": "es-ES",
  "es-MX": "es-MX",
  it: "it",
  nl: "nl",
  pl: "pl",
  ja: "ja",
};

export const LOCALE_OG: Record<Locale, string> = {
  en: "en_US",
  "pt-BR": "pt_BR",
  de: "de_DE",
  fr: "fr_FR",
  "es-ES": "es_ES",
  "es-MX": "es_MX",
  it: "it_IT",
  nl: "nl_NL",
  pl: "pl_PL",
  ja: "ja_JP",
};

export const LOCALE_HREFLANG: Record<Locale | "x-default", string> = {
  en: "en",
  "pt-BR": "pt-BR",
  de: "de",
  fr: "fr",
  "es-ES": "es-ES",
  "es-MX": "es-MX",
  it: "it",
  nl: "nl",
  pl: "pl",
  ja: "ja",
  "x-default": "x-default",
};

export const LOCALE_SWITCH_LABEL: Record<Locale, string> = {
  en: "EN",
  "pt-BR": "PT",
  de: "DE",
  fr: "FR",
  "es-ES": "ES",
  "es-MX": "MX",
  it: "IT",
  nl: "NL",
  pl: "PL",
  ja: "JA",
};

/** Path clusters that have reciprocal hreflang. Missing locales are omitted. */
export const PAGE_CLUSTERS: Array<{ id: string; pages: Partial<Record<Locale, string>> }> = [
  {
    id: "home",
    pages: {
      en: "/",
      "pt-BR": "/pt-br",
      de: "/de",
      fr: "/fr",
      "es-ES": "/es",
      "es-MX": "/es-mx",
      it: "/it",
      nl: "/nl",
      pl: "/pl",
      ja: "/ja",
    },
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
  {
    id: "fr-salary",
    pages: {
      en: "/salary/salary-after-tax/france",
      fr: "/fr/salaire-brut-net",
    },
  },
  {
    id: "fr-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/france/guide",
      fr: "/fr/salaire-brut-net/guide",
    },
  },
  {
    id: "fr-tva",
    pages: {
      en: "/tax/vat-rates/france",
      fr: "/fr/tva",
    },
  },
  {
    id: "fr-tva-guide",
    pages: {
      en: "/tax/vat-rates/france/guide",
      fr: "/fr/tva/guide",
    },
  },
  {
    id: "es-salary",
    pages: {
      en: "/salary/salary-after-tax/spain",
      "es-ES": "/es/sueldo-neto",
    },
  },
  {
    id: "es-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/spain/guide",
      "es-ES": "/es/sueldo-neto/guia",
    },
  },
  {
    id: "es-iva",
    pages: {
      en: "/tax/vat-rates/spain",
      "es-ES": "/es/iva",
    },
  },
  {
    id: "es-iva-guide",
    pages: {
      en: "/tax/vat-rates/spain/guide",
      "es-ES": "/es/iva/guia",
    },
  },
  {
    id: "mx-salary",
    pages: {
      en: "/salary/salary-after-tax/mexico",
      "es-MX": "/es-mx/sueldo-neto",
    },
  },
  {
    id: "mx-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/mexico/guide",
      "es-MX": "/es-mx/sueldo-neto/guia",
    },
  },
  {
    id: "mx-iva",
    pages: {
      en: "/tax/vat-rates/mexico",
      "es-MX": "/es-mx/iva",
    },
  },
  {
    id: "mx-iva-guide",
    pages: {
      en: "/tax/vat-rates/mexico/guide",
      "es-MX": "/es-mx/iva/guia",
    },
  },
  {
    id: "it-salary",
    pages: {
      en: "/salary/salary-after-tax/italy",
      it: "/it/stipendio-netto",
    },
  },
  {
    id: "it-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/italy/guide",
      it: "/it/stipendio-netto/guida",
    },
  },
  {
    id: "it-iva",
    pages: {
      en: "/tax/vat-rates/italy",
      it: "/it/iva",
    },
  },
  {
    id: "it-iva-guide",
    pages: {
      en: "/tax/vat-rates/italy/guide",
      it: "/it/iva/guida",
    },
  },
  {
    id: "nl-salary",
    pages: {
      en: "/salary/salary-after-tax/netherlands",
      nl: "/nl/bruto-netto",
    },
  },
  {
    id: "nl-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/netherlands/guide",
      nl: "/nl/bruto-netto/gids",
    },
  },
  {
    id: "nl-btw",
    pages: {
      en: "/tax/vat-rates/netherlands",
      nl: "/nl/btw",
    },
  },
  {
    id: "nl-btw-guide",
    pages: {
      en: "/tax/vat-rates/netherlands/guide",
      nl: "/nl/btw/gids",
    },
  },
  {
    id: "pl-salary",
    pages: {
      en: "/salary/salary-after-tax/poland",
      pl: "/pl/brutto-netto",
    },
  },
  {
    id: "pl-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/poland/guide",
      pl: "/pl/brutto-netto/przewodnik",
    },
  },
  {
    id: "pl-vat",
    pages: {
      en: "/tax/vat-rates/poland",
      pl: "/pl/vat",
    },
  },
  {
    id: "pl-vat-guide",
    pages: {
      en: "/tax/vat-rates/poland/guide",
      pl: "/pl/vat/przewodnik",
    },
  },
  {
    id: "ja-salary",
    pages: {
      en: "/salary/salary-after-tax/japan",
      ja: "/ja/tedori",
    },
  },
  {
    id: "ja-salary-guide",
    pages: {
      en: "/salary/salary-after-tax/japan/guide",
      ja: "/ja/tedori/annai",
    },
  },
  {
    id: "ja-shohizei",
    pages: {
      en: "/tax/vat-rates/japan",
      ja: "/ja/shohizei",
    },
  },
  {
    id: "ja-shohizei-guide",
    pages: {
      en: "/tax/vat-rates/japan/guide",
      ja: "/ja/shohizei/annai",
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
