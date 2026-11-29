export interface VatCountry {
  slug: string;
  name: string;
  /** Standard VAT/GST rate as a percentage (e.g. 20 = 20%) */
  standardRate: number;
  /** Reduced VAT rates as percentages */
  reducedRates: number[];
  currency: string;
  currencySymbol: string;
  /** Official sources for this country's VAT data */
  sources: { label: string; url: string; retrieved: string }[];
  /** ISO date when data was last updated */
  lastUpdated: string;
  /** Tax year the data applies to */
  taxYear: string;
}

export const vatRates: VatCountry[] = [
  {
    slug: "uk",
    name: "United Kingdom",
    standardRate: 20,
    reducedRates: [5, 0],
    currency: "GBP",
    currencySymbol: "\u00A3",
    sources: [
      { label: "GOV.UK VAT Rates", url: "https://www.gov.uk/vat-rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "germany",
    name: "Germany",
    standardRate: 19,
    reducedRates: [7],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "BZSt German VAT Rates", url: "https://www.bzst.de/EN/Steuern_international/Umsatzsteuer/Steuersaetze/steuersaetze_node.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "france",
    name: "France",
    standardRate: 20,
    reducedRates: [10, 5.5, 2.1],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "French Tax Authority VAT Rates", url: "https://www.impots.gouv.fr/particulier/questions/taux-tva", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "italy",
    name: "Italy",
    standardRate: 22,
    reducedRates: [10, 5, 4],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "Agenzia delle Entrate VAT Rates", url: "https://www.agenziaentrate.gov.it/portale/web/guest/schede/agevolazioni/iva/aliquote-iva", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "spain",
    name: "Spain",
    standardRate: 21,
    reducedRates: [10, 4],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "AEAT Spanish VAT Rates", url: "https://www.agenciatributaria.gob.es/AEAT.internet/en_gb/Inicio/La_Agencia_Tributaria/Campanas/Campana_del_IVA/Tipos_impositivos_IVA.shtml", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    standardRate: 21,
    reducedRates: [9],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "Belastingdienst BTW Tarieven", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/btw/tarieven_btw/tarieven_btw", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "belgium",
    name: "Belgium",
    standardRate: 21,
    reducedRates: [12, 6],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "FPS Finance Belgium VAT", url: "https://finances.belgium.be/fr/entreprises/tva/taux_tva", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "austria",
    name: "Austria",
    standardRate: 20,
    reducedRates: [13, 10],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "BMF Austria VAT Rates", url: "https://www.bmf.gv.at/themen/steuern/umsatzsteuer/umsatzsteuerliche-vorschriften/steuersaetze.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "portugal",
    name: "Portugal",
    standardRate: 23,
    reducedRates: [13, 6],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "AT Portugal VAT Rates", url: "https://www.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/iva.htm", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "ireland",
    name: "Ireland",
    standardRate: 23,
    reducedRates: [13.5, 9, 4.8],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "Revenue Ireland VAT Rates", url: "https://www.revenue.ie/en/vat/vat-rates/index.aspx", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "sweden",
    name: "Sweden",
    standardRate: 25,
    reducedRates: [12, 6],
    currency: "SEK",
    currencySymbol: "kr",
    sources: [
      { label: "Skatteverket Swedish VAT", url: "https://www.skatteverket.se/foretagochorganisationer/moms/momssatser.4.18e1b10334ebe8bc80001712.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "denmark",
    name: "Denmark",
    standardRate: 25,
    reducedRates: [],
    currency: "DKK",
    currencySymbol: "kr",
    sources: [
      { label: "SKAT Denmark VAT", url: "https://www.skat.dk/skat.aspx?oid=2255603", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "norway",
    name: "Norway",
    standardRate: 25,
    reducedRates: [15, 12],
    currency: "NOK",
    currencySymbol: "kr",
    sources: [
      { label: "Skatteetaten Norway VAT", url: "https://www.skatteetaten.no/en/business-and-organisation/vat-and-duties/vat/rates/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "finland",
    name: "Finland",
    standardRate: 25.5,
    reducedRates: [14, 10],
    currency: "EUR",
    currencySymbol: "\u20AC",
    sources: [
      { label: "Vero Finland VAT Rates", url: "https://www.vero.fi/en/businesses-and-organisations/vat/vat-rates/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "poland",
    name: "Poland",
    standardRate: 23,
    reducedRates: [8, 5],
    currency: "PLN",
    currencySymbol: "z\u0142",
    sources: [
      { label: "Polish Tax Authority VAT", url: "https://www.gov.pl/web/finanse/stawki-podatku-od-towarow-i-uslug", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    standardRate: 8.1,
    reducedRates: [3.8, 2.6],
    currency: "CHF",
    currencySymbol: "CHF",
    sources: [
      { label: "ESTV Swiss VAT Rates", url: "https://www.estv.admin.ch/estv/en/home/mehrwertsteuer/mwst-saetze.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "canada",
    name: "Canada",
    standardRate: 5,
    reducedRates: [],
    currency: "CAD",
    currencySymbol: "$",
    sources: [
      { label: "CRA GST/HST Rates", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-rates.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "australia",
    name: "Australia",
    standardRate: 10,
    reducedRates: [],
    currency: "AUD",
    currencySymbol: "$",
    sources: [
      { label: "ATO GST Rates", url: "https://www.ato.gov.au/business/gst/gst-rates-and-calculating-gst", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    standardRate: 15,
    reducedRates: [],
    currency: "NZD",
    currencySymbol: "$",
    sources: [
      { label: "IRD NZ GST Rates", url: "https://www.ird.govt.nz/gst/gst-rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "japan",
    name: "Japan",
    standardRate: 10,
    reducedRates: [8],
    currency: "JPY",
    currencySymbol: "\u00A5",
    sources: [
      { label: "NTA Japan Consumption Tax", url: "https://www.nta.go.jp/english/taxes/consumption/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "south-korea",
    name: "South Korea",
    standardRate: 10,
    reducedRates: [],
    currency: "KRW",
    currencySymbol: "\u20A9",
    sources: [
      { label: "NTS Korea VAT Rates", url: "https://www.nts.go.kr/eng/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "india",
    name: "India",
    standardRate: 18,
    reducedRates: [12, 5, 0],
    currency: "INR",
    currencySymbol: "\u20B9",
    sources: [
      { label: "CBIC India GST Rates", url: "https://www.cbic.gov.in/htdocs-cbec/gst/gst-rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "singapore",
    name: "Singapore",
    standardRate: 9,
    reducedRates: [],
    currency: "SGD",
    currencySymbol: "$",
    sources: [
      { label: "IRAS Singapore GST", url: "https://www.iras.gov.sg/taxes/goods-services-tax/gst-rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "south-africa",
    name: "South Africa",
    standardRate: 15,
    reducedRates: [],
    currency: "ZAR",
    currencySymbol: "R",
    sources: [
      { label: "SARS South Africa VAT", url: "https://www.sars.gov.za/types-of-tax/value-added-tax/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "brazil",
    name: "Brazil",
    standardRate: 17,
    reducedRates: [12, 7],
    currency: "BRL",
    currencySymbol: "R$",
    sources: [
      { label: "Receita Federal Brazil ICMS/IPI", url: "https://www.gov.br/receitafederal/pt-br/assuntos/tributarios/impostos", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    slug: "mexico",
    name: "Mexico",
    standardRate: 16,
    reducedRates: [],
    currency: "MXN",
    currencySymbol: "$",
    sources: [
      { label: "SAT Mexico IVA", url: "https://www.gob.mx/sat/documentos/tasas-del-iva-2025", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
];
