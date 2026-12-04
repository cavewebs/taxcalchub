export interface TaxBracket {
  /** Minimum income for this bracket (inclusive) */
  min: number;
  /** Maximum income for this bracket (inclusive), null for the top bracket */
  max: number | null;
  /** Marginal tax rate as a decimal (e.g. 0.20 = 20%) */
  rate: number;
}

export interface Country {
  slug: string;
  name: string;
  currency: string;
  currencySymbol: string;
  /** Personal allowance / tax-free threshold in local currency */
  personalAllowance: number;
  /** Country-specific label for the social security deduction */
  socialSecurityLabel: string;
  /** Social security brackets — same structure as income tax brackets */
  socialSecurityBrackets: TaxBracket[];
  /** Income tax brackets applied to TAXABLE income (after personalAllowance) */
  taxBrackets: TaxBracket[];
  /** Official sources for this country's tax data */
  sources: { label: string; url: string; retrieved: string }[];
  /** ISO date when data was last updated */
  lastUpdated: string;
  /** Tax year the data applies to */
  taxYear: string;
  /** For Canada: available provinces/territories */
  provinces?: string[];
  /**
   * How the personal allowance changes with income. A flat `personalAllowance`
   * is the default; these rules cover the UK taper and France's percentage
   * abatement.
   */
  allowanceRule?:
    | { type: "taper"; threshold: number; rate: number }
    | { type: "percentage"; rate: number; cap: number; min: number };
  /** Non-refundable credit subtracted from income tax, e.g. Poland's tax-free amount. */
  taxCredit?: number;
  /** Credit available only below an income limit, e.g. Mexico's employment subsidy. */
  lowIncomeCredit?: { maxIncome: number; amount: number };
  /** Rebate that can reduce tax to zero below a taxable-income limit, e.g. India 87A. */
  rebate?: { taxableIncomeLimit: number; maxRebate: number };
  /** Employee health contribution charged separately from social insurance. */
  healthContribution?: { label: string; rate: number; cap?: number };
  /** Deduct employee social security from the income-tax base (Japan, Canada). */
  deductSocialSecurityFromTaxBase?: boolean;
  /** Salary-income deduction before the personal allowance (Japan's 給与所得控除). */
  salaryDeduction?: { rate: number; cap: number; min: number };
  /** Assumptions a reader should know before relying on the result. */
  modelNotes?: string[];
}

export const countries: Country[] = [
  {
    // 2025 US federal tax brackets (single filer)
    // Standard deduction $15,750 (OBBB Act, signed July 2025)
    // FICA: Social Security 6.2% on first $176,100 + Medicare 1.45% uncapped
    // + Additional Medicare 0.9% above $200,000
    // Brackets are on TAXABLE income (after standard deduction)
    slug: "us",
    name: "United States",
    currency: "USD",
    currencySymbol: "$",
    personalAllowance: 15750,
    socialSecurityLabel: "FICA (Social Security & Medicare)",
    socialSecurityBrackets: [
      { min: 0, max: 176100, rate: 0.0765 },
      { min: 176100, max: 200000, rate: 0.0145 },
      { min: 200000, max: null, rate: 0.0235 },
    ],
    taxBrackets: [
      { min: 0, max: 11925, rate: 0.10 },
      { min: 11925, max: 48475, rate: 0.12 },
      { min: 48475, max: 103350, rate: 0.22 },
      { min: 103350, max: 197300, rate: 0.24 },
      { min: 197300, max: 250525, rate: 0.32 },
      { min: 250525, max: 626350, rate: 0.35 },
      { min: 626350, max: null, rate: 0.37 },
    ],
    sources: [
      { label: "IRS 2025 Tax Brackets", url: "https://www.irs.gov/newsroom/irs-provides-tax-inflation-adjustments-for-tax-year-2025", retrieved: "2025-01-15" },
      { label: "Social Security Administration 2025", url: "https://www.ssa.gov/oact/cola/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    modelNotes: [
      "Single filer. Federal tax only; choose a state to add state income tax.",
      "FICA is Social Security 6.2% up to $176,100, Medicare 1.45%, and the 0.9% Additional Medicare tax above $200,000.",
    ],
  },
  {
    // 2025-26 UK — personal allowance £12,570 (frozen until 2028)
    // Source: gov.uk/income-tax-rates
    // Bands on total income: PA up to £12,570, Basic £12,571-£50,270,
    //   Higher £50,271-£125,140, Additional over £125,140
    // Brackets here are on TAXABLE income (after PA):
    //   Basic: 0-37,700 (= 50,270 - 12,570)
    //   Higher: 37,700-112,570 (= 125,140 - 12,570)
    //   Additional: over 112,570
    // NI: 8% between PT (£12,570) and UEL (£50,270), 2% above UEL
    slug: "uk",
    name: "United Kingdom",
    currency: "GBP",
    currencySymbol: "\u00A3",
    personalAllowance: 12570,
    socialSecurityLabel: "National Insurance",
    socialSecurityBrackets: [
      { min: 0, max: 12570, rate: 0.0 },
      { min: 12570, max: 50270, rate: 0.08 },
      { min: 50270, max: null, rate: 0.02 },
    ],
    taxBrackets: [
      { min: 0, max: 37700, rate: 0.20 },
      { min: 37700, max: 112570, rate: 0.40 },
      { min: 112570, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "GOV.UK Income Tax Rates 2025-26", url: "https://www.gov.uk/income-tax-rates", retrieved: "2025-01-15" },
      { label: "GOV.UK National Insurance Rates", url: "https://www.gov.uk/government/publications/rates-and-thresholds-for-employers-2025-to-2026", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025-26",
    allowanceRule: { type: "taper", threshold: 100000, rate: 0.5 },
    modelNotes: [
      "The personal allowance falls by £1 for every £2 earned above £100,000, which creates the 60% marginal band between £100,000 and £125,140.",
      "Employee National Insurance is 8% between £12,570 and £50,270 and 2% above.",
      "Scotland has different income tax bands; this model uses England, Wales and Northern Ireland.",
      "Tax band breakdown (sample: £50,000 gross): Tax-free allowance £12,570. Taxable income £37,430. Tax at 20% on £37,700 basic band = £7,540. Tax at 40% on £−270 higher band = £−108. Total tax approx £7,432. Net approx £42,568.",
    ],
  },
  {
    // 2025 Canada federal — BPA $16,129 (indexed for 2025)
    // Source: canada.ca/en/revenue-agency
    // Effective 2025 lowest rate: 14.5% (14% from July 1, blended)
    // Brackets are on TAXABLE income (after BPA)
    // CPP1: 5.95% on earnings $3,500–$71,300 (2025)
    // CPP2: 4.00% on earnings $71,300–$81,200
    // EI: 1.64% on earnings $0–$65,700
    slug: "canada",
    name: "Canada",
    currency: "CAD",
    currencySymbol: "$",
    personalAllowance: 16129,
    socialSecurityLabel: "CPP & EI Contributions",
    socialSecurityBrackets: [
      { min: 0, max: 3500, rate: 0.0164 },
      { min: 3500, max: 65700, rate: 0.0759 },
      { min: 65700, max: 71300, rate: 0.0595 },
      { min: 71300, max: 81200, rate: 0.04 },
    ],
    taxBrackets: [
      { min: 0, max: 57375, rate: 0.145 },
      { min: 57375, max: 114750, rate: 0.205 },
      { min: 114750, max: 177882, rate: 0.26 },
      { min: 177882, max: 253414, rate: 0.29 },
      { min: 253414, max: null, rate: 0.33 },
    ],
    sources: [
      { label: "Canada Revenue Agency 2025 Tax Rates", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html", retrieved: "2025-01-15" },
      { label: "CPP/EI Rates 2025", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    provinces: ["ON", "BC", "QC", "AB", "MB", "SK", "NB", "NS", "PE", "NL", "NT", "NU", "YT"],
    deductSocialSecurityFromTaxBase: true,
    modelNotes: [
      "Federal tax uses the 2025 blended lowest rate of 14.5%. Provincial tax is added when you pick a province or territory.",
      "Provincial surtaxes, credits and Quebec's abatement are not modelled; Ontario's surtax in particular can add tax above roughly $86,000.",
    ],
  },
  {
    // 2024-25 / 2025-26 Australia — Stage 3 tax cuts
    // Source: ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents
    // Brackets are on TOTAL income (0% band acts as tax-free threshold)
    // personalAllowance = 0 because the 0% bracket handles the tax-free threshold
    // Medicare levy 2% on all income (low-income exemption ignored for simplicity)
    slug: "australia",
    name: "Australia",
    currency: "AUD",
    currencySymbol: "$",
    personalAllowance: 0,
    socialSecurityLabel: "Medicare Levy",
    socialSecurityBrackets: [
      { min: 0, max: null, rate: 0.02 },
    ],
    taxBrackets: [
      { min: 0, max: 18200, rate: 0.0 },
      { min: 18200, max: 45000, rate: 0.16 },
      { min: 45000, max: 135000, rate: 0.30 },
      { min: 135000, max: 190000, rate: 0.37 },
      { min: 190000, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "ATO Tax Rates 2024-25", url: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2024-25",
    modelNotes: [
      "The low income tax offset, the Medicare levy low-income exemption and the seniors offset are not modelled.",
      "The 2% Medicare levy is charged on all income in this model.",
    ],
  },
  {
    // 2025 Germany — Grundfreibetrag €12,096
    // Source: taxsummaries.pwc.com/germany
    // Germany uses a progressive formula (not flat steps) in zones 2 & 3.
    // Simplified to average marginal rates per zone.
    // Brackets are on TOTAL income (0% band acts as Grundfreibetrag)
    // personalAllowance = 0 because the 0% bracket handles the tax-free threshold
    // Employee social insurance: health ~8.75% + pension 9.3% + unemployment 1.3%
    //   + care 1.7% = ~21.05%. Capped at BBG: health/care €69,300, pension €96,600
    slug: "germany",
    name: "Germany",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "Sozialversicherung (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 69300, rate: 0.2105 },
      { min: 69300, max: 96600, rate: 0.106 },
    ],
    taxBrackets: [
      { min: 0, max: 12096, rate: 0.0 },
      { min: 12096, max: 17005, rate: 0.14 },
      { min: 17005, max: 68480, rate: 0.2397 },
      { min: 68480, max: 277825, rate: 0.42 },
      { min: 277825, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "PwC Germany Tax Summary 2025", url: "https://taxsummaries.pwc.com/germany", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    deductSocialSecurityFromTaxBase: true,
    modelNotes: [
      "Germany's progressive formula is approximated by average marginal rates inside each zone, so mid-range incomes can differ by a few hundred euros.",
      "Social insurance is deducted from taxable income. The employee allowance (Werbungskosten) is not separately modelled.",
      "Social insurance uses 21.05% employee share below the contribution ceilings and 10.6% between them; the childless care surcharge is included.",
    ],
  },
  {
    // 2025 France — barème for 2024 income (declared 2025)
    // Source: service-public.gouv.fr
    // Brackets are per part of quotient familial, on TOTAL income
    // personalAllowance = 0 because the 0% bracket handles the threshold
    // Employee contributions: CSG 9.2% + CRDS 0.5% (on 98.25% of gross) +
    //   old-age 6.9% capped + 0.4% uncapped + pension ~4.01% capped
    // Simplified: ~22% up to annual ceiling €48,060, ~10.5% above
    slug: "france",
    name: "France",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "Cotisations Sociales (Social Contributions)",
    socialSecurityBrackets: [
      { min: 0, max: 48060, rate: 0.22 },
      { min: 48060, max: null, rate: 0.105 },
    ],
    taxBrackets: [
      { min: 0, max: 11497, rate: 0.0 },
      { min: 11497, max: 29315, rate: 0.11 },
      { min: 29315, max: 83823, rate: 0.30 },
      { min: 83823, max: 180294, rate: 0.41 },
      { min: 180294, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "Service Public France Barème 2025", url: "https://www.service-public.fr/particuliers/vosdroits/F31663", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    allowanceRule: { type: "percentage", rate: 0.1, cap: 14426, min: 504 },
    modelNotes: [
      "The 10% professional-expense deduction is applied, capped at €14,426 for 2024 income.",
      "The quotient familial is one part (single filer with no dependants).",
      "Employee social contributions are simplified to about 22% up to the ceiling and 10.5% above it.",
    ],
  },
  {
    // 2025 Ireland — standard rate band €44,000 (single)
    // Source: revenue.ie
    // Personal tax credit €2,000 + PAYE credit €2,000 = effective allowance ~€20,000
    // Brackets are on TOTAL income, credits reduce the tax owed
    // personalAllowance approximated from combined credits
    // PRSI: 4.2% on all earnings above €352/week (≈€18,304/year)
    // USC 2025: 0.5% up to €12,012, 2% to €27,382, 3% to €70,044, 8% above
    slug: "ireland",
    name: "Ireland",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 20000,
    socialSecurityLabel: "PRSI & USC",
    socialSecurityBrackets: [
      { min: 0, max: 12012, rate: 0.005 },
      { min: 12012, max: 18304, rate: 0.02 },
      { min: 18304, max: 27382, rate: 0.062 },
      { min: 27382, max: 70044, rate: 0.072 },
      { min: 70044, max: null, rate: 0.122 },
    ],
    taxBrackets: [
      { min: 0, max: 44000, rate: 0.20 },
      { min: 44000, max: null, rate: 0.40 },
    ],
    sources: [
      { label: "Revenue Ireland 2025 Tax Rates", url: "https://www.revenue.ie/en/jobs-and-pensions/tax-credits-and-reliefs/tax-credits-and-reliefs.htm", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    modelNotes: [
      "The €4,000 combined personal and PAYE credits are modelled as a €20,000 allowance, which gives the same tax at the 20% band.",
      "PRSI and USC are combined into one deduction; the €352 weekly PRSI exemption is approximated at €18,304 a year.",
    ],
  },
  {
    // 2025 Netherlands Box 1 — combined income tax + social insurance in brackets
    // Source: belastingdienst.nl
    // Social insurance (27.65%) is baked into the first bracket rate
    // No separate personal allowance (tax credits applied instead)
    // Since SS is included in the tax brackets, SS brackets are empty
    slug: "netherlands",
    name: "Netherlands",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "Sociale Verzekeringen (Social Insurance)",
    socialSecurityBrackets: [],
    taxBrackets: [
      { min: 0, max: 38441, rate: 0.3582 },
      { min: 38441, max: 76817, rate: 0.3748 },
      { min: 76817, max: null, rate: 0.495 },
    ],
    sources: [
      { label: "Belastingdienst 2025 Tarieven", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/tarieven_en_bedragen/tarieven_box_1", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    modelNotes: [
      "The general tax credit and labour tax credit are not modelled, so tax on low and middle incomes is overstated.",
      "The first bracket includes the 27.65% national insurance contribution, which is why no separate social security line appears.",
    ],
  },
  {
    // 2025 Spain — IRPF combined national + regional general scale
    // Source: taxsummaries.pwc.com/spain
    // Personal minimum allowance €5,550
    // Brackets are on TAXABLE income (after personal minimum)
    // Employee SS: 6.48% on earnings up to max base €4,909.50/month (€58,914/year)
    slug: "spain",
    name: "Spain",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 5550,
    socialSecurityLabel: "Seguridad Social (Social Security)",
    socialSecurityBrackets: [
      { min: 0, max: 58914, rate: 0.0648 },
    ],
    taxBrackets: [
      { min: 0, max: 12450, rate: 0.19 },
      { min: 12450, max: 20200, rate: 0.24 },
      { min: 20200, max: 35200, rate: 0.30 },
      { min: 35200, max: 60000, rate: 0.37 },
      { min: 60000, max: 300000, rate: 0.45 },
      { min: 300000, max: null, rate: 0.47 },
    ],
    sources: [
      { label: "PwC Spain Tax Summary 2025", url: "https://taxsummaries.pwc.com/spain", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    modelNotes: [
      "The scale is the combined national and regional general scale. Regions can vary it: Madrid is lower, Catalonia and Valencia higher.",
      "The personal and family minimums beyond the €5,550 personal minimum are not modelled.",
    ],
  },
  {
    // 2025 Italy — IRPEF 3 brackets (structural from 2024 Budget Law)
    // Source: taxsummaries.pwc.com/italy
    // No-tax area for employees handled via credits, not a direct PA
    // Brackets are on TOTAL income
    // personalAllowance = 0 (credits handle the no-tax area)
    // INPS employee: 9.19% up to €55,448, 10.19% above (up to €120,607)
    slug: "italy",
    name: "Italy",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "INPS (Contributi Previdenziali)",
    socialSecurityBrackets: [
      { min: 0, max: 55448, rate: 0.0919 },
      { min: 55448, max: 120607, rate: 0.1019 },
    ],
    taxBrackets: [
      { min: 0, max: 28000, rate: 0.23 },
      { min: 28000, max: 50000, rate: 0.35 },
      { min: 50000, max: null, rate: 0.43 },
    ],
    sources: [
      { label: "PwC Italy Tax Summary 2025", url: "https://taxsummaries.pwc.com/italy", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    modelNotes: [
      "The no-tax area and employee tax credits (detrazioni) are not modelled, so tax on incomes below about €20,000 is overstated.",
      "INPS is 9.19% up to €55,448, 10.19% to the €120,607 ceiling, and stops above it.",
    ],
  },
  {
    // FY 2025-26 India new tax regime
    // Source: incometax.gov.in
    // Basic exemption ₹4,00,000 is built into the 0% slab
    // Standard deduction ₹75,000 for salaried — modeled as personalAllowance
    // Brackets are on TOTAL income (0% band handles basic exemption)
    // EPF: 12% on basic salary (simplified as 12% up to ₹15,000/month = ₹180,000/year cap)
    slug: "india",
    name: "India",
    currency: "INR",
    currencySymbol: "\u20B9",
    personalAllowance: 75000,
    socialSecurityLabel: "EPF (Employee Provident Fund)",
    socialSecurityBrackets: [
      { min: 0, max: 180000, rate: 0.12 },
    ],
    taxBrackets: [
      { min: 0, max: 400000, rate: 0.0 },
      { min: 400000, max: 800000, rate: 0.05 },
      { min: 800000, max: 1200000, rate: 0.10 },
      { min: 1200000, max: 1600000, rate: 0.15 },
      { min: 1600000, max: 2000000, rate: 0.20 },
      { min: 2000000, max: 2400000, rate: 0.25 },
      { min: 2400000, max: null, rate: 0.30 },
    ],
    sources: [
      { label: "Income Tax India FY 2025-26", url: "https://www.incometax.gov.in/iec/foportal/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025-26",
    modelNotes: [
      "The standard deduction of ₹75,000 for salaried employees is modelled as a personal allowance.",
      "EPF (Employee Provident Fund) is 12% of basic salary, capped at ₹1,80,000 per year.",
      "Resident tax (10%) is not included.",
    ],
  },
  {
    // 2025/2026 Singapore — YA 2025/2026 rates (from YA 2024 onwards)
    // Source: iras.gov.sg
    // Brackets are on chargeable income (after reliefs/deductions)
    // The 0% band up to $20,000 acts as the tax-free threshold
    // personalAllowance = 0 because the 0% bracket handles the threshold
    // CPF employee 20% on OW up to $6,800/month ($81,600/year)
    // Total annual cap $102,000 including AW
    slug: "singapore",
    name: "Singapore",
    currency: "SGD",
    currencySymbol: "$",
    personalAllowance: 0,
    socialSecurityLabel: "CPF (Central Provident Fund)",
    socialSecurityBrackets: [
      { min: 0, max: 102000, rate: 0.20 },
    ],
    taxBrackets: [
      { min: 0, max: 20000, rate: 0.0 },
      { min: 20000, max: 30000, rate: 0.02 },
      { min: 30000, max: 40000, rate: 0.035 },
      { min: 40000, max: 80000, rate: 0.07 },
      { min: 80000, max: 120000, rate: 0.115 },
      { min: 120000, max: 160000, rate: 0.15 },
      { min: 160000, max: 200000, rate: 0.18 },
      { min: 200000, max: 240000, rate: 0.19 },
      { min: 240000, max: 280000, rate: 0.195 },
      { min: 280000, max: 320000, rate: 0.20 },
      { min: 320000, max: 500000, rate: 0.22 },
      { min: 500000, max: 1000000, rate: 0.23 },
      { min: 1000000, max: null, rate: 0.24 },
    ],
    sources: [
      { label: "IRAS Singapore Tax Rates YA 2025", url: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates", retrieved: "2025-01-15" },
      { label: "CPF Contribution Rates", url: "https://www.cpf.gov.sg/employer/contribution-rates", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025-26",
    modelNotes: [
      "Chargeable income uses only the CPF deduction; personal reliefs such as the earned income relief are not modelled.",
      "CPF is 20% of wages up to the $102,000 annual ceiling.",
    ],
  },
  {
    // 2025 Brazil — IRPF brackets
    // Source: receita.economia.gov.br
    // Brackets on TOTAL income; no separate personal allowance (deduções na declaração)
    // INSS employee: 7.5% to 14% progressive, capped at R$ 9,880.80
    // Simplified: average ~11% on first ~R$ 7,500/month
    slug: "brazil",
    name: "Brazil",
    currency: "BRL",
    currencySymbol: "R$",
    personalAllowance: 0,
    socialSecurityLabel: "INSS (Social Security)",
    socialSecurityBrackets: [
      { min: 0, max: 18216, rate: 0.075 },
      { min: 18216, max: 30559.8, rate: 0.09 },
      { min: 30559.8, max: 45838.08, rate: 0.12 },
      { min: 45838.08, max: 90089.88, rate: 0.14 },
    ],
    taxBrackets: [
      { min: 0, max: 27110.4, rate: 0.0 },
      { min: 27110.4, max: 33919.8, rate: 0.075 },
      { min: 33919.8, max: 45012.6, rate: 0.15 },
      { min: 45012.6, max: 55976.16, rate: 0.225 },
      { min: 55976.16, max: null, rate: 0.275 },
    ],
    sources: [
      { label: "Receita Federal IRPF 2025", url: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabela-do-irpf", retrieved: "2025-01-15" },
      { label: "INSS Contribution Rates 2025", url: "https://www.gov.br/previdencia/pt-br/assuntos/contribuicao", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    modelNotes: [
      "The annual INSS table is the monthly 2025 table multiplied by 12; contributions stop at the R$90,089.88 annual ceiling.",
      "The simplified 20% deduction and itemised deductions are not modelled, so taxable income can be overstated.",
    ],
  },
  {
    // 2025 Mexico — ISR brackets (Resident individuals)
    // Source: sat.gob.mx
    // Personal allowance: none. The employment subsidy is a credit, modelled below.
    // IMSS employee: ~2.875% on base salary up to 25 UMA (~MXN 1,031,838/year)
    slug: "mexico",
    name: "Mexico",
    currency: "MXN",
    currencySymbol: "$",
    personalAllowance: 0,
    socialSecurityLabel: "IMSS (Social Security)",
    socialSecurityBrackets: [
      { min: 0, max: 1031838, rate: 0.02875 },
    ],
    taxBrackets: [
      { min: 0, max: 8952.49, rate: 0.0192 },
      { min: 8952.49, max: 75984.55, rate: 0.064 },
      { min: 75984.55, max: 133536.07, rate: 0.1088 },
      { min: 133536.07, max: 155229.8, rate: 0.16 },
      { min: 155229.8, max: 185852.57, rate: 0.1792 },
      { min: 185852.57, max: 374837.88, rate: 0.2136 },
      { min: 374837.88, max: 590795.99, rate: 0.2352 },
      { min: 590795.99, max: 1127926.84, rate: 0.3 },
      { min: 1127926.84, max: 1503902.46, rate: 0.32 },
      { min: 1503902.46, max: 4511707.38, rate: 0.34 },
      { min: 4511707.38, max: null, rate: 0.35 },
    ],
    sources: [
      { label: "SAT ISR 2025 Tarifa", url: "https://www.gob.mx/sat/documentos/tarifa-del-isr-para-personas-fisicas-2025", retrieved: "2025-01-15" },
      { label: "IMSS Contribution Rates", url: "https://www.gob.mx/imss", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    lowIncomeCredit: { maxIncome: 122052, amount: 5700 },
    modelNotes: [
      "The employment subsidy is modelled as a credit of up to MXN 5,700 a year for income at or below MXN 122,052 (MXN 10,171 a month).",
      "IMSS is approximated at 2.875% of salary up to 25 UMA; the full employee schedule is more granular.",
    ],
  },
  {
    // 2025 Japan — Income Tax + Resident Tax
    // Source: nta.go.jp
    // Basic exemption ¥480,000; spouse exemption ¥380,000
    // Brackets on TAXABLE income (after exemptions)
    // Social insurance: health ~5% + pension 9.15% + employment 0.3% = ~14.45% (capped)
    slug: "japan",
    name: "Japan",
    currency: "JPY",
    currencySymbol: "¥",
    personalAllowance: 480000,
    socialSecurityLabel: "Social Insurance (Health + Pension + Employment)",
    socialSecurityBrackets: [
      { min: 0, max: 7800000, rate: 0.1445 },
      { min: 7800000, max: 16680000, rate: 0.053 },
      { min: 16680000, max: null, rate: 0.003 },
    ],
    taxBrackets: [
      { min: 0, max: 1950000, rate: 0.05 },
      { min: 1950000, max: 3300000, rate: 0.10 },
      { min: 3300000, max: 6950000, rate: 0.20 },
      { min: 6950000, max: 9000000, rate: 0.23 },
      { min: 9000000, max: 18000000, rate: 0.33 },
      { min: 18000000, max: 40000000, rate: 0.40 },
      { min: 40000000, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "NTA Japan 2025 Income Tax", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm", retrieved: "2025-01-15" },
      { label: "Japan Pension Service Rates", url: "https://www.nenkin.go.jp/service/jukyu/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    deductSocialSecurityFromTaxBase: true,
    salaryDeduction: { rate: 0.3, cap: 1950000, min: 550000 },
    modelNotes: [
      "The employment income deduction is approximated at 30% of salary, with a ¥550,000 floor and a ¥1,950,000 cap.",
      "Social insurance is deducted from taxable income and stops in stages: pension at ¥7.8m, health at ¥16.68m.",
      "Resident tax (10%) is not included.",
    ],
  },
  {
    // 2025 Poland — PIT brackets (12%/32% with tax-free amount)
    // Source: podatki.gov.pl
    // Kwota wolna od podatku: 30,000 PLN, delivered as a 3,600 PLN credit
    // Solidarity surcharge 4% on income > 1,000,000 PLN
    // ZUS employee: 13.71% up to the annual cap of 30x average salary (260,190 PLN for 2025)
    // Health contribution (NFZ): 9% of gross minus ZUS, not deductible from PIT
    slug: "poland",
    name: "Poland",
    currency: "PLN",
    currencySymbol: "zł",
    personalAllowance: 0,
    socialSecurityLabel: "ZUS (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 260190, rate: 0.1371 },
    ],
    healthContribution: { label: "Health contribution (NFZ)", rate: 0.09 },
    taxBrackets: [
      { min: 0, max: 120000, rate: 0.12 },
      { min: 120000, max: 1000000, rate: 0.32 },
      { min: 1000000, max: null, rate: 0.36 }, // 32% + 4% solidarity
    ],
    sources: [
      { label: "Polish Tax Authority PIT 2025", url: "https://www.podatki.gov.pl/media/8151/stawki-podatku-dochodowego-od-osob-fizycznych-2025.pdf", retrieved: "2025-01-15" },
      { label: "ZUS Contribution Rates 2025", url: "https://www.zus.pl/skladki/skladki-na-ubezpieczenia-spoleczne/", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    taxCredit: 3600,
    modelNotes: [
      "The 30,000 PLN tax-free amount is applied as a 3,600 PLN credit, which is how it works above the first bracket.",
      "The 9% health contribution is charged on gross minus ZUS and is not deductible from income tax.",
      "ZUS stops at the 260,190 PLN annual cap; the health contribution has no cap.",
    ],
  },
  {
    // 2025 Switzerland — Federal + Canton/Commune (Zurich as example)
    // Source: estv.admin.ch, zh.ch
    // Switzerland: federal direct tax + cantonal/communal tax
    // Varies significantly by canton; using Zurich as representative
    // Federal: progressive up to 11.5%; Zurich total ~22% top
    // AHV/IV/EO: 10.6% (split 50/50 employer/employee). FAK and FA are employer-only.
    // Employee share is 5.3%, capped at CHF 148,200 for AHV/IV/EO.
    slug: "switzerland",
    name: "Switzerland (Zurich)",
    currency: "CHF",
    currencySymbol: "CHF",
    personalAllowance: 0, // Varies by canton; simplified
    socialSecurityLabel: "AHV/IV/EO (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 148200, rate: 0.053 },
      { min: 148200, max: null, rate: 0.0 },
    ],
    taxBrackets: [
      { min: 0, max: 15000, rate: 0.0 },
      { min: 15000, max: 30000, rate: 0.02 },
      { min: 30000, max: 50000, rate: 0.03 },
      { min: 50000, max: 100000, rate: 0.05 },
      { min: 100000, max: 200000, rate: 0.08 },
      { min: 200000, max: 400000, rate: 0.11 },
      { min: 400000, max: 800000, rate: 0.13 },
      { min: 800000, max: null, rate: 0.115 }, // Federal max ~11.5%; Zurich combined ~22%
    ],
    sources: [
      { label: "ESTV Federal Tax 2025", url: "https://www.estv.admin.ch/estv/en/home/direkte-bundessteuer/tarife.html", retrieved: "2025-01-15" },
      { label: "Zurich Cantonal Tax 2025", url: "https://www.zh.ch/en/tax-finance/taxes/individuals.html", retrieved: "2025-01-15" },
      { label: "AHV/IV/EO Contribution Rates", url: "https://www.ahv-iv.ch/beitraege", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
    modelNotes: [
      "The rate scale is a simplified federal-plus-Zurich schedule. Other cantons differ, sometimes by several percentage points.",
      "Only the 5.3% employee AHV/IV/EO contribution is deducted; pension fund (BVG) and accident insurance (UVG) are not modelled.",
      "Church tax and wealth tax are not included.",
    ],
  },
];
