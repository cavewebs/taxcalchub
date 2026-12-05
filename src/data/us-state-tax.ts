import type { TaxBracket } from "./countries";

/**
 * 2026 state individual income tax for a single filer, wage income only.
 *
 * Brackets are applied to state taxable income: gross minus the state standard
 * deduction and any personal exemption that works as a deduction. A handful of
 * states deliver their personal exemption as a non-refundable credit instead;
 * those are held in `credit` and subtracted after the bracket tax.
 *
 * NYC resident tax and the Yonkers resident surcharge are optional on New York
 * (`usLocal`). Other city and county taxes are excluded and noted where material.
 *
 * Source: Tax Foundation, State Individual Income Tax Rates and Brackets, 2026
 * (as of 1 January 2026, published 17 February 2026).
 * https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/
 */
export interface UsStateTax {
  slug: string;
  name: string;
  abbreviation: string;
  /** False for states that levy no tax on wage income. */
  taxesWages: boolean;
  /** Standard deduction plus any personal exemption treated as a deduction. */
  deduction: number;
  /** Non-refundable credit subtracted from bracket tax. */
  credit: number;
  /** Brackets on state taxable income. Empty when taxesWages is false. */
  brackets: TaxBracket[];
  /** Local taxes or phaseouts the single-filer model does not capture. */
  note?: string;
  taxYear: string;
  lastUpdated: string;
  sources: { label: string; url: string; retrieved: string }[];
}

export type UsLocalOption = "none" | "nyc" | "yonkers";

const TAX_YEAR = "2026";
const RETRIEVED = "2026-02-17";
const TAX_FOUNDATION =
  "https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/";

/**
 * Turns "rate applies above threshold" pairs into contiguous min/max brackets.
 * A positive first threshold means the state has a 0% band below it.
 */
function brackets(pairs: Array<[rate: number, from: number]>): TaxBracket[] {
  if (pairs.length === 0) return [];
  const result: TaxBracket[] = [];
  if (pairs[0][1] > 0) {
    result.push({ min: 0, max: pairs[0][1], rate: 0 });
  }
  pairs.forEach(([rate, from], index) => {
    const next = pairs[index + 1];
    result.push({ min: from, max: next ? next[1] : null, rate });
  });
  return result;
}

/**
 * NYC resident income tax 2026, NYS-50-T-NYC (1/26), single filer.
 * https://www.tax.ny.gov/forms/current-forms/withholding/nys-50-t-nyc.htm
 * 3.078% / 3.762% / 3.819% / 3.876% at $12,000 / $25,000 / $50,000.
 * Applied to NY taxable income (gross minus the NY $8,000 standard deduction).
 */
export const NYC_RESIDENT_BRACKETS: TaxBracket[] = brackets([
  [0.03078, 0],
  [0.03762, 12000],
  [0.03819, 25000],
  [0.03876, 50000],
]);

/**
 * Yonkers resident surcharge 16.75% of New York State income tax.
 * NYS-50-T-Y, effective 1 January 2026.
 * https://www.tax.ny.gov/forms/current-forms/withholding/nys-50-t-y.htm
 */
export const YONKERS_RESIDENT_SURCHARGE = 0.1675;

function state(
  slug: string,
  name: string,
  abbreviation: string,
  revenueUrl: string,
  deduction: number,
  credit: number,
  pairs: Array<[rate: number, from: number]>,
  note?: string
): UsStateTax {
  return {
    slug,
    name,
    abbreviation,
    taxesWages: true,
    deduction,
    credit,
    brackets: brackets(pairs),
    note,
    taxYear: TAX_YEAR,
    lastUpdated: RETRIEVED,
    sources: [
      { label: "Tax Foundation 2026 state rates", url: TAX_FOUNDATION, retrieved: RETRIEVED },
      { label: `${name} revenue department`, url: revenueUrl, retrieved: RETRIEVED },
    ],
  };
}

function noTax(
  slug: string,
  name: string,
  abbreviation: string,
  note?: string
): UsStateTax {
  return {
    slug,
    name,
    abbreviation,
    taxesWages: false,
    deduction: 0,
    credit: 0,
    brackets: [],
    note,
    taxYear: TAX_YEAR,
    lastUpdated: RETRIEVED,
    sources: [
      { label: "Tax Foundation 2026 state rates", url: TAX_FOUNDATION, retrieved: RETRIEVED },
    ],
  };
}

export const usStateTaxes: UsStateTax[] = [
  state("alabama", "Alabama", "AL", "https://www.revenue.alabama.gov/", 4500, 0, [
    [0.02, 0], [0.04, 500], [0.05, 3000],
  ], "Counties and cities may add local income tax. The standard deduction phases down above $25,499 of AGI."),
  noTax("alaska", "Alaska", "AK", "No state tax on wage income."),
  state("arizona", "Arizona", "AZ", "https://azdor.gov/", 8350, 0, [
    [0.025, 0],
  ], "Arizona still uses the pre-OBBBA federal standard deduction ($8,350) for 2026."),
  state("arkansas", "Arkansas", "AR", "https://www.dfa.arkansas.gov/offices/income-tax/", 2470, 29, [
    [0.02, 0], [0.039, 4600],
  ]),
  state("california", "California", "CA", "https://www.ftb.ca.gov/", 5540, 153, [
    [0.01, 0], [0.02, 11079], [0.04, 26264], [0.06, 41452], [0.08, 57542],
    [0.093, 72724], [0.103, 371479], [0.113, 445771], [0.123, 742953],
    [0.133, 1000000],
  ], "State disability insurance (1.3% of wages, no ceiling) is not included. Local payroll taxes may also apply."),
  state("colorado", "Colorado", "CO", "https://tax.colorado.gov/", 16100, 0, [
    [0.044, 0],
  ]),
  state("connecticut", "Connecticut", "CT", "https://portal.ct.gov/DRS", 15000, 0, [
    [0.02, 0], [0.045, 10000], [0.055, 50000], [0.06, 100000], [0.065, 200000],
    [0.069, 250000], [0.0699, 500000],
  ], "The personal exemption phases out above $30,000 of AGI and is fully gone at $45,000; this model keeps it at every income. Connecticut recapture of the 2% band is not modelled."),
  state("delaware", "Delaware", "DE", "https://revenue.delaware.gov/", 3250, 110, [
    [0.022, 2000], [0.039, 5000], [0.048, 10000], [0.052, 20000], [0.0555, 25000],
    [0.066, 60000],
  ]),
  noTax("florida", "Florida", "FL", "No state tax on wage income."),
  state("georgia", "Georgia", "GA", "https://dor.georgia.gov/", 12000, 0, [
    [0.0519, 0],
  ]),
  state("hawaii", "Hawaii", "HI", "https://tax.hawaii.gov/", 5544, 0, [
    [0.014, 0], [0.032, 9600], [0.055, 14400], [0.064, 19200], [0.068, 24000],
    [0.072, 36000], [0.076, 48000], [0.079, 125000], [0.0825, 175000],
    [0.09, 225000], [0.10, 275000], [0.11, 325000],
  ]),
  state("idaho", "Idaho", "ID", "https://tax.idaho.gov/", 16100, 0, [
    [0.053, 4811],
  ]),
  state("illinois", "Illinois", "IL", "https://tax.illinois.gov/", 2925, 0, [
    [0.0495, 0],
  ]),
  state("indiana", "Indiana", "IN", "https://www.in.gov/dor/", 1000, 0, [
    [0.0295, 0],
  ], "Counties add local income tax, typically 0.5% to 3%."),
  state("iowa", "Iowa", "IA", "https://revenue.iowa.gov/", 16100, 40, [
    [0.038, 0],
  ]),
  state("kansas", "Kansas", "KS", "https://www.ksrevenue.gov/", 12765, 0, [
    [0.052, 0], [0.0558, 23000],
  ]),
  state("kentucky", "Kentucky", "KY", "https://revenue.ky.gov/", 3360, 0, [
    [0.035, 0],
  ], "Local occupational taxes may apply."),
  state("louisiana", "Louisiana", "LA", "https://revenue.louisiana.gov/", 12875, 0, [
    [0.03, 0],
  ]),
  state("maine", "Maine", "ME", "https://www.maine.gov/revenue/", 13650, 0, [
    [0.058, 0], [0.0675, 27399], [0.0715, 64849],
  ]),
  state("maryland", "Maryland", "MD", "https://www.marylandtaxes.gov/", 6550, 0, [
    [0.02, 0], [0.03, 1000], [0.04, 2000], [0.0475, 3000], [0.05, 100000],
    [0.0525, 125000], [0.055, 150000], [0.0575, 250000], [0.0625, 500000],
    [0.065, 1000000],
  ], "Maryland counties add a local income tax of roughly 2.25% to 3.2%; it is not included."),
  state("massachusetts", "Massachusetts", "MA", "https://www.mass.gov/orgs/massachusetts-department-of-revenue", 4400, 0, [
    [0.05, 0], [0.09, 1083150],
  ]),
  state("michigan", "Michigan", "MI", "https://www.michigan.gov/treasury", 5900, 0, [
    [0.0425, 0],
  ], "Cities may add a local income tax."),
  state("minnesota", "Minnesota", "MN", "https://www.revenue.state.mn.us/", 15300, 0, [
    [0.0535, 0], [0.068, 33310], [0.0785, 109430], [0.0985, 203150],
  ]),
  state("mississippi", "Mississippi", "MS", "https://www.dor.ms.gov/", 8300, 0, [
    [0.04, 10000],
  ]),
  state("missouri", "Missouri", "MO", "https://dor.mo.gov/", 16100, 0, [
    [0.02, 1348], [0.025, 2696], [0.03, 4044], [0.035, 5392], [0.04, 6740],
    [0.045, 8088], [0.047, 9436],
  ], "St. Louis City and some localities add a local earnings tax."),
  state("montana", "Montana", "MT", "https://mtrevenue.gov/", 16100, 0, [
    [0.047, 0], [0.0565, 47500],
  ]),
  state("nebraska", "Nebraska", "NE", "https://revenue.nebraska.gov/", 8850, 176, [
    [0.0246, 0], [0.0351, 4130], [0.0455, 24760],
  ]),
  noTax("nevada", "Nevada", "NV", "No state tax on wage income."),
  noTax("new-hampshire", "New Hampshire", "NH", "The interest and dividends tax was repealed for 2025; wages are not taxed."),
  state("new-jersey", "New Jersey", "NJ", "https://www.nj.gov/treasury/taxation/", 1000, 0, [
    [0.014, 0], [0.0175, 20000], [0.035, 35000], [0.05525, 40000], [0.0637, 75000],
    [0.0897, 500000], [0.1075, 1000000],
  ]),
  state("new-mexico", "New Mexico", "NM", "https://www.tax.newmexico.gov/", 16100, 0, [
    [0.015, 0], [0.032, 5500], [0.043, 16500], [0.047, 33500], [0.049, 66500],
    [0.059, 210000],
  ]),
  state("new-york", "New York", "NY", "https://www.tax.ny.gov/", 8000, 0, [
    [0.039, 0], [0.044, 8500], [0.0515, 11700], [0.054, 13900], [0.059, 80650],
    [0.0685, 215400], [0.0965, 1077550], [0.103, 5000000], [0.109, 25000000],
  ], "Pick NYC or Yonkers to add the resident city tax. Other localities are not modelled. New York recapture of lower brackets at high incomes is not modelled."),
  state("north-carolina", "North Carolina", "NC", "https://www.ncdor.gov/", 12750, 0, [
    [0.0399, 0],
  ]),
  state("north-dakota", "North Dakota", "ND", "https://www.tax.nd.gov/", 16100, 0, [
    [0.0195, 48475], [0.025, 244825],
  ]),
  state("ohio", "Ohio", "OH", "https://tax.ohio.gov/", 2400, 0, [
    [0.0275, 26050],
  ], "Municipal income taxes, typically 1% to 3%, are not included. The personal exemption steps down above $40,000 of AGI and is gone above $500,000."),
  state("oklahoma", "Oklahoma", "OK", "https://oklahoma.gov/tax.html", 7350, 0, [
    [0.025, 3750], [0.035, 4900], [0.045, 7200],
  ]),
  state("oregon", "Oregon", "OR", "https://www.oregon.gov/dor/", 2910, 256, [
    [0.0475, 0], [0.0675, 4550], [0.0875, 11400], [0.099, 125000],
  ], "Some jurisdictions add local payroll or income taxes."),
  state("pennsylvania", "Pennsylvania", "PA", "https://www.revenue.pa.gov/", 0, 0, [
    [0.0307, 0],
  ], "Local earned income tax, typically 1% to 3%, is not included."),
  state("rhode-island", "Rhode Island", "RI", "https://tax.ri.gov/", 16450, 0, [
    [0.0375, 0], [0.0475, 82050], [0.0599, 186450],
  ]),
  state("south-carolina", "South Carolina", "SC", "https://dor.sc.gov/", 8350, 0, [
    [0.03, 3640], [0.06, 18230],
  ], "The 6% top rate is scheduled to revert to 6.2% on 1 July 2026."),
  noTax("south-dakota", "South Dakota", "SD", "No state tax on wage income."),
  noTax("tennessee", "Tennessee", "TN", "No state tax on wage income."),
  noTax("texas", "Texas", "TX", "No state tax on wage income."),
  state("utah", "Utah", "UT", "https://tax.utah.gov/", 0, 966, [
    [0.045, 0],
  ], "The standard deduction is delivered as a $966 credit that phases out above about $18,213 of AGI."),
  state("vermont", "Vermont", "VT", "https://tax.vermont.gov/", 12950, 0, [
    [0.0335, 0], [0.066, 49400], [0.076, 119700], [0.0875, 249700],
  ]),
  state("virginia", "Virginia", "VA", "https://www.tax.virginia.gov/", 9680, 0, [
    [0.02, 0], [0.03, 3000], [0.05, 5000], [0.0575, 17000],
  ]),
  noTax("washington", "Washington", "WA", "Wages are not taxed. A 7% tax applies to long-term capital gains, and a 0.58% long-term care payroll tax applies to wages."),
  state("west-virginia", "West Virginia", "WV", "https://tax.wv.gov/", 2000, 0, [
    [0.0222, 0], [0.0296, 10000], [0.0333, 25000], [0.0444, 40000], [0.0482, 60000],
  ]),
  state("wisconsin", "Wisconsin", "WI", "https://www.revenue.wi.gov/", 14660, 0, [
    [0.035, 0], [0.044, 15110], [0.053, 51950], [0.0765, 332720],
  ], "The standard deduction phases out above $20,119 of income."),
  noTax("wyoming", "Wyoming", "WY", "No state tax on wage income."),
  state("district-of-columbia", "District of Columbia", "DC", "https://otr.cfo.dc.gov/", 16100, 0, [
    [0.04, 0], [0.06, 10000], [0.065, 40000], [0.085, 60000], [0.0925, 250000],
    [0.0975, 500000], [0.1075, 1000000],
  ]),
];

export function getStateTaxBySlug(slug: string): UsStateTax | undefined {
  return usStateTaxes.find((item) => item.slug === slug);
}

export const stateTaxSlugs = usStateTaxes.map((item) => item.slug);
