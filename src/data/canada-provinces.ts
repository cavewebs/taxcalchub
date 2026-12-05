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

const RETRIEVED = "2026-12-05";
const T4127 =
  "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html";

function province(
  code: string,
  name: string,
  personalAllowance: number,
  brackets: Array<[min: number, max: number | null, rate: number]>,
  source: { label: string; url: string }
): CanadaProvince {
  return {
    code,
    name,
    personalAllowance,
    taxBrackets: brackets.map(([min, max, rate]) => ({ min, max, rate })),
    sources: [{ ...source, retrieved: RETRIEVED }],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
  };
}

export const canadaProvinces: CanadaProvince[] = [
  province(
    "ON",
    "Ontario",
    12989,
    [
      [0, 53891, 0.0505],
      [53891, 107785, 0.0915],
      [107785, 150000, 0.1116],
      [150000, 220000, 0.1216],
      [220000, null, 0.1316],
    ],
    { label: "CRA T4127 Table 8.1 Ontario 2026", url: T4127 }
  ),
  province(
    "BC",
    "British Columbia",
    13216,
    [
      [0, 50363, 0.0506],
      [50363, 100728, 0.077],
      [100728, 115648, 0.105],
      [115648, 140430, 0.1229],
      [140430, 190405, 0.147],
      [190405, 265545, 0.168],
      [265545, null, 0.205],
    ],
    { label: "CRA T4127 Table 8.1 British Columbia 2026", url: T4127 }
  ),
  {
    code: "QC",
    name: "Quebec",
    personalAllowance: 18952,
    taxBrackets: [
      { min: 0, max: 54345, rate: 0.14 },
      { min: 54345, max: 108680, rate: 0.19 },
      { min: 108680, max: 132245, rate: 0.24 },
      { min: 132245, max: null, rate: 0.2575 },
    ],
    sources: [
      {
        label: "Revenu Québec income tax rates 2026",
        url: "https://www.revenuquebec.ca/en/citizens/income-tax-return/completing-your-income-tax-return/income-tax-rates/",
        retrieved: RETRIEVED,
      },
      {
        label: "Revenu Québec: principaux changements 2026 (montant personnel de base 18 952 $)",
        url: "https://www.revenuquebec.ca/fr/entreprises/retenues-a-la-source-et-cotisations-de-lemployeur/employeur-principaux-changements-2027/employeur-principaux-changements-2026/",
        retrieved: RETRIEVED,
      },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
  },
  province(
    "AB",
    "Alberta",
    22769,
    [
      [0, 61200, 0.08],
      [61200, 154259, 0.10],
      [154259, 185111, 0.12],
      [185111, 246813, 0.13],
      [246813, 370220, 0.14],
      [370220, null, 0.15],
    ],
    { label: "CRA T4127 Table 8.1 Alberta 2026", url: T4127 }
  ),
  province(
    "MB",
    "Manitoba",
    15780,
    [
      [0, 47000, 0.108],
      [47000, 100000, 0.1275],
      [100000, null, 0.174],
    ],
    { label: "CRA T4127 Table 8.1 Manitoba 2026", url: T4127 }
  ),
  province(
    "SK",
    "Saskatchewan",
    20381,
    [
      [0, 54532, 0.105],
      [54532, 155805, 0.125],
      [155805, null, 0.145],
    ],
    { label: "CRA T4127 Table 8.1 Saskatchewan 2026", url: T4127 }
  ),
  province(
    "NB",
    "New Brunswick",
    13664,
    [
      [0, 52333, 0.094],
      [52333, 104666, 0.14],
      [104666, 193861, 0.16],
      [193861, null, 0.195],
    ],
    { label: "CRA T4127 Table 8.1 New Brunswick 2026", url: T4127 }
  ),
  province(
    "NS",
    "Nova Scotia",
    11932,
    [
      [0, 30995, 0.0879],
      [30995, 61991, 0.1495],
      [61991, 97417, 0.1667],
      [97417, 157124, 0.175],
      [157124, null, 0.21],
    ],
    { label: "CRA T4127 Table 8.1 Nova Scotia 2026", url: T4127 }
  ),
  province(
    "PE",
    "Prince Edward Island",
    15000,
    [
      [0, 33928, 0.095],
      [33928, 65820, 0.1347],
      [65820, 106890, 0.166],
      [106890, 142520, 0.1762],
      [142520, null, 0.19],
    ],
    { label: "CRA T4127 Table 8.1 Prince Edward Island 2026", url: T4127 }
  ),
  province(
    "NL",
    "Newfoundland and Labrador",
    11188,
    [
      [0, 44678, 0.087],
      [44678, 89354, 0.145],
      [89354, 159528, 0.158],
      [159528, 223340, 0.178],
      [223340, 285319, 0.198],
      [285319, 570638, 0.208],
      [570638, 1141275, 0.213],
      [1141275, null, 0.218],
    ],
    { label: "CRA T4127 Table 8.1 Newfoundland and Labrador 2026", url: T4127 }
  ),
  province(
    "NT",
    "Northwest Territories",
    18198,
    [
      [0, 53003, 0.059],
      [53003, 106009, 0.086],
      [106009, 172346, 0.122],
      [172346, null, 0.1405],
    ],
    { label: "CRA T4127 Table 8.1 Northwest Territories 2026", url: T4127 }
  ),
  province(
    "NU",
    "Nunavut",
    19659,
    [
      [0, 55801, 0.04],
      [55801, 111602, 0.07],
      [111602, 181439, 0.09],
      [181439, null, 0.115],
    ],
    { label: "CRA T4127 Table 8.1 Nunavut 2026", url: T4127 }
  ),
  province(
    "YT",
    "Yukon",
    16452,
    [
      [0, 58523, 0.064],
      [58523, 117045, 0.09],
      [117045, 181440, 0.109],
      [181440, 500000, 0.128],
      [500000, null, 0.15],
    ],
    { label: "CRA T4127 Table 8.1 Yukon 2026", url: T4127 }
  ),
];

export function getProvinceByCode(code: string): CanadaProvince | undefined {
  return canadaProvinces.find((p) => p.code === code);
}

export const provinceCodes = canadaProvinces.map((p) => p.code);
