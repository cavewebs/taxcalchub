import { TaxBracket } from "./countries";

export interface CanadaProvince {
  code: string;
  name: string;
  /** Personal basic personal amount (BPA) in CAD */
  personalAllowance: number;
  /** Provincial tax brackets — applied to TAXABLE income (after federal BPA + provincial BPA) */
  taxBrackets: TaxBracket[];
  /** Official sources for this province's tax data */
  sources: { label: string; url: string; retrieved: string }[];
  /** ISO date when data was last updated */
  lastUpdated: string;
  /** Tax year the data applies to */
  taxYear: string;
}

export const canadaProvinces: CanadaProvince[] = [
  {
    // 2025 Ontario — BPA $12,399 (indexed)
    // Source: ontario.ca/document/2025-personal-income-tax-rates
    // Surtax: 20% on Ontario tax > $5,554, 36% on Ontario tax > $7,108
    // Simplified: brackets include average surtax effect
    code: "ON",
    name: "Ontario",
    personalAllowance: 12399,
    taxBrackets: [
      { min: 0, max: 49231, rate: 0.0505 },
      { min: 49231, max: 98463, rate: 0.0915 },
      { min: 98463, max: 150000, rate: 0.1116 },
      { min: 150000, max: 220000, rate: 0.1216 },
      { min: 220000, max: null, rate: 0.1316 },
    ],
    sources: [
      { label: "Ontario 2025 Personal Income Tax Rates", url: "https://www.ontario.ca/document/2025-personal-income-tax-rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 British Columbia — BPA $12,932 (indexed)
    // Source: gov.bc.ca/gov/content/taxes/income-taxes/personal/rates
    code: "BC",
    name: "British Columbia",
    personalAllowance: 12932,
    taxBrackets: [
      { min: 0, max: 45654, rate: 0.0506 },
      { min: 45654, max: 91310, rate: 0.077 },
      { min: 91310, max: 104835, rate: 0.105 },
      { min: 104835, max: 127299, rate: 0.1229 },
      { min: 127299, max: 172602, rate: 0.147 },
      { min: 172602, max: 240716, rate: 0.168 },
      { min: 240716, max: null, rate: 0.205 },
    ],
    sources: [
      { label: "BC 2025 Personal Income Tax Rates", url: "https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Quebec — BPA $18,056 (indexed)
    // Source: revenuquebec.ca
    // Quebec has its own tax system; federal tax is reduced by 16.5% (abatement)
    // This models provincial tax ONLY (federal abatement handled separately if needed)
    code: "QC",
    name: "Quebec",
    personalAllowance: 18056,
    taxBrackets: [
      { min: 0, max: 49275, rate: 0.14 },
      { min: 49275, max: 98540, rate: 0.19 },
      { min: 98540, max: 119910, rate: 0.24 },
      { min: 119910, max: null, rate: 0.2575 },
    ],
    sources: [
      { label: "Revenu Québec 2025 Tax Rates", url: "https://www.revenuquebec.ca/en/citizens/income-tax/rates/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Alberta — BPA $21,885 (highest in Canada, indexed)
    // Source: alberta.ca/personal-income-tax.aspx
    // Single flat rate on taxable income above BPA
    code: "AB",
    name: "Alberta",
    personalAllowance: 21885,
    taxBrackets: [
      { min: 0, max: 148269, rate: 0.10 },
      { min: 148269, max: 177922, rate: 0.12 },
      { min: 177922, max: 237230, rate: 0.13 },
      { min: 237230, max: 355845, rate: 0.14 },
      { min: 355845, max: null, rate: 0.15 },
    ],
    sources: [
      { label: "Alberta 2025 Personal Income Tax", url: "https://www.alberta.ca/personal-income-tax.aspx", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Manitoba — BPA $15,000 (indexed)
    // Source: gov.mb.ca/finance/tao/pit.html
    code: "MB",
    name: "Manitoba",
    personalAllowance: 15000,
    taxBrackets: [
      { min: 0, max: 36842, rate: 0.108 },
      { min: 36842, max: 79625, rate: 0.1275 },
      { min: 79625, max: null, rate: 0.174 },
    ],
    sources: [
      { label: "Manitoba 2025 Personal Income Tax", url: "https://www.gov.mb.ca/finance/tao/pit.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Saskatchewan — BPA $18,491 (indexed)
    // Source: saskatchewan.ca/business/taxes-licensing-and-reporting
    code: "SK",
    name: "Saskatchewan",
    personalAllowance: 18491,
    taxBrackets: [
      { min: 0, max: 49720, rate: 0.105 },
      { min: 49720, max: 142058, rate: 0.125 },
      { min: 142058, max: null, rate: 0.145 },
    ],
    sources: [
      { label: "Saskatchewan 2025 Personal Income Tax Rates", url: "https://www.saskatchewan.ca/business/taxes-licensing-and-reporting/provincial-taxes/personal-income-tax", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 New Brunswick — BPA $13,044 (indexed)
    // Source: gnb.ca/finance
    code: "NB",
    name: "New Brunswick",
    personalAllowance: 13044,
    taxBrackets: [
      { min: 0, max: 47715, rate: 0.094 },
      { min: 47715, max: 95431, rate: 0.1482 },
      { min: 95431, max: 176853, rate: 0.1652 },
      { min: 176853, max: null, rate: 0.1784 },
    ],
    sources: [
      { label: "New Brunswick 2025 Tax Rates", url: "https://www2.gnb.ca/content/gnb/en/departments/finance/taxes.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Nova Scotia — BPA $11,481 (indexed)
    // Source: novascotia.ca/finance/personal-income-tax/
    code: "NS",
    name: "Nova Scotia",
    personalAllowance: 11481,
    taxBrackets: [
      { min: 0, max: 29590, rate: 0.0879 },
      { min: 29590, max: 59180, rate: 0.1495 },
      { min: 59180, max: 93000, rate: 0.1667 },
      { min: 93000, max: 150000, rate: 0.175 },
      { min: 150000, max: null, rate: 0.21 },
    ],
    sources: [
      { label: "Nova Scotia 2025 Personal Income Tax", url: "https://www.novascotia.ca/finance/personal-income-tax/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Prince Edward Island — BPA $14,250 (indexed)
    // Source: princeedwardisland.ca/en/information/finance/tax-rates
    code: "PE",
    name: "Prince Edward Island",
    personalAllowance: 14250,
    taxBrackets: [
      { min: 0, max: 33267, rate: 0.098 },
      { min: 33267, max: 66534, rate: 0.138 },
      { min: 66534, max: null, rate: 0.167 },
    ],
    sources: [
      { label: "PEI 2025 Tax Rates", url: "https://www.princeedwardisland.ca/en/information/finance/tax-rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Newfoundland and Labrador — BPA $10,382 (indexed)
    // Source: gov.nl.ca/fin
    code: "NL",
    name: "Newfoundland and Labrador",
    personalAllowance: 10382,
    taxBrackets: [
      { min: 0, max: 41457, rate: 0.087 },
      { min: 41457, max: 82913, rate: 0.145 },
      { min: 82913, max: 148027, rate: 0.158 },
      { min: 148027, max: 207239, rate: 0.173 },
      { min: 207239, max: 276319, rate: 0.183 },
      { min: 276319, max: 552638, rate: 0.193 },
      { min: 552638, max: 1105276, rate: 0.203 },
      { min: 1105276, max: null, rate: 0.218 },
    ],
    sources: [
      { label: "NL 2025 Personal Income Tax Rates", url: "https://www.gov.nl.ca/fin/personal-income-tax/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Northwest Territories — BPA $17,268 (indexed)
    // Source: gov.nt.ca
    code: "NT",
    name: "Northwest Territories",
    personalAllowance: 17268,
    taxBrackets: [
      { min: 0, max: 48678, rate: 0.059 },
      { min: 48678, max: 97357, rate: 0.086 },
      { min: 97357, max: 154650, rate: 0.122 },
      { min: 154650, max: null, rate: 0.1405 },
    ],
    sources: [
      { label: "NWT 2025 Personal Income Tax", url: "https://www.gov.nt.ca/en/services/personal-income-tax", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Nunavut — BPA $19,274 (indexed, highest after AB)
    // Source: gov.nu.ca
    code: "NU",
    name: "Nunavut",
    personalAllowance: 19274,
    taxBrackets: [
      { min: 0, max: 50877, rate: 0.04 },
      { min: 50877, max: 101754, rate: 0.07 },
      { min: 101754, max: 165429, rate: 0.09 },
      { min: 165429, max: null, rate: 0.115 },
    ],
    sources: [
      { label: "Nunavut 2025 Tax Rates", url: "https://www.gov.nu.ca/finance/information/personal-income-tax", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Yukon — BPA $15,705 (indexed)
    // Source: yukon.ca/en/finance
    // Uses federal tax brackets with Yukon tax rates
    code: "YT",
    name: "Yukon",
    personalAllowance: 15705,
    taxBrackets: [
      { min: 0, max: 53359, rate: 0.064 },
      { min: 53359, max: 106717, rate: 0.09 },
      { min: 106717, max: 165430, rate: 0.109 },
      { min: 165430, max: 500000, rate: 0.128 },
      { min: 500000, max: null, rate: 0.15 },
    ],
    sources: [
      { label: "Yukon 2025 Personal Income Tax", url: "https://yukon.ca/en/personal-income-tax", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
];

// Helper to get province by code
export function getProvinceByCode(code: string): CanadaProvince | undefined {
  return canadaProvinces.find((p) => p.code === code);
}

// All province codes for select dropdown
export const provinceCodes = canadaProvinces.map((p) => p.code);