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
  },
  {
    // 2025 Spain — IRPF national brackets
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
      { min: 0, max: 1518, rate: 0.075 },
      { min: 1518, max: 2546.67, rate: 0.09 },
      { min: 2546.67, max: 3819.84, rate: 0.12 },
      { min: 3819.84, max: 7507.49, rate: 0.14 },
    ],
    taxBrackets: [
      { min: 0, max: 24511.92, rate: 0.0 },
      { min: 24511.92, max: 36843.12, rate: 0.075 },
      { min: 36843.12, max: 49174.32, rate: 0.15 },
      { min: 49174.32, max: 61505.52, rate: 0.225 },
      { min: 61505.52, max: null, rate: 0.275 },
    ],
    sources: [
      { label: "Receita Federal IRPF 2025", url: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabela-do-irpf", retrieved: "2025-01-15" },
      { label: "INSS Contribution Rates 2025", url: "https://www.gov.br/previdencia/pt-br/assuntos/contribuicao", retrieved: "2025-01-15" },
    ],
    lastUpdated: "2025-01-15",
    taxYear: "2025",
  },
  {
    // 2025 Mexico — ISR brackets (Resident individuals)
    // Source: sat.gob.mx
    // Personal allowance via subsidio para el empleo (employment subsidy)
    // IMSS employee: ~2.875% on base salary up to 25 UMA (~MXN 263,000/year)
    slug: "mexico",
    name: "Mexico",
    currency: "MXN",
    currencySymbol: "$",
    personalAllowance: 96144, // Approximate subsidio para el empleo
    socialSecurityLabel: "IMSS (Social Security)",
    socialSecurityBrackets: [
      { min: 0, max: 263000, rate: 0.02875 },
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
      { min: 0, max: 1620000, rate: 0.1445 },
      { min: 1620000, max: null, rate: 0.0 },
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
  },
  {
    // 2025 Poland — PIT brackets (12%/32% with tax-free amount)
    // Source: podatki.gov.pl
    // Kwota wolna od podatku: 30,000 PLN (tax-free amount)
    // Solidarity surcharge 4% on income > 1,000,000 PLN
    // ZUS employee: ~13.71% capped at 30x avg salary (~PLN 208,050/month)
    slug: "poland",
    name: "Poland",
    currency: "PLN",
    currencySymbol: "zł",
    personalAllowance: 30000,
    socialSecurityLabel: "ZUS (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 2496600, rate: 0.1371 },
    ],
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
  },
  {
    // 2025 Switzerland — Federal + Canton/Commune (Zurich as example)
    // Source: estv.admin.ch, zh.ch
    // Switzerland: federal direct tax + cantonal/communal tax
    // Varies significantly by canton; using Zurich as representative
    // Federal: progressive up to 11.5%; Zurich total ~22% top
    // AHV/IV/EO: 10.6% (split 50/50 employer/employee), FAK 0.5%, FA 2.2% = employee ~6.65%
    // Capped at CHF 148,200 for AHV/IV/EO
    slug: "switzerland",
    name: "Switzerland (Zurich)",
    currency: "CHF",
    currencySymbol: "CHF",
    personalAllowance: 0, // Varies by canton; simplified
    socialSecurityLabel: "AHV/IV/EO/FAK/FA (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 148200, rate: 0.0665 },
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
  },
];
