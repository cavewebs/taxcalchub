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
  /** Extra levy on income tax after credits, e.g. India's 4% cess or Japan's 2.1% reconstruction tax. */
  taxOnTaxRate?: number;
  /**
   * Reduction of income tax from a taxable-income threshold, e.g. Brazil Lei 15.270.
   * Below `zeroUntil` tax is zero; between that and `fadeUntil` the cut is
   * `fadeIntercept - fadeSlope * gross`.
   */
  taxReduction?: {
    zeroUntil: number;
    fadeUntil: number;
    fadeIntercept: number;
    fadeSlope: number;
  };
  /** Employee health contribution charged separately from social insurance. */
  healthContribution?: { label: string; rate: number; cap?: number };
  /** Deduct employee social security from the income-tax base (Japan, Canada). */
  deductSocialSecurityFromTaxBase?: boolean;
  /** Salary-income deduction before the personal allowance (Japan's 給与所得控除). */
  salaryDeduction?: { rate: number; cap: number; min: number };
  /** Assumptions a reader should know before relying on the result. */
  modelNotes?: string[];
}

const RETRIEVED = "2026-12-05";

export const countries: Country[] = [
  {
    // 2026 US federal tax brackets (single filer)
    // Standard deduction $16,100 (Rev. Proc. 2025-32 / IR-2025-102)
    // FICA: Social Security 6.2% on first $184,500 + Medicare 1.45% uncapped
    // + Additional Medicare 0.9% above $200,000
    // Brackets are on TAXABLE income (after standard deduction)
    slug: "us",
    name: "United States",
    currency: "USD",
    currencySymbol: "$",
    personalAllowance: 16100,
    socialSecurityLabel: "FICA (Social Security & Medicare)",
    socialSecurityBrackets: [
      { min: 0, max: 184500, rate: 0.0765 },
      { min: 184500, max: 200000, rate: 0.0145 },
      { min: 200000, max: null, rate: 0.0235 },
    ],
    taxBrackets: [
      { min: 0, max: 12400, rate: 0.10 },
      { min: 12400, max: 50400, rate: 0.12 },
      { min: 50400, max: 105700, rate: 0.22 },
      { min: 105700, max: 201775, rate: 0.24 },
      { min: 201775, max: 256225, rate: 0.32 },
      { min: 256225, max: 640600, rate: 0.35 },
      { min: 640600, max: null, rate: 0.37 },
    ],
    sources: [
      { label: "IRS tax inflation adjustments for tax year 2026 (IR-2025-102)", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026", retrieved: RETRIEVED },
      { label: "IRS Revenue Procedure 2025-32", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf", retrieved: RETRIEVED },
      { label: "SSA contribution and benefit base 2026", url: "https://www.ssa.gov/oact/COLA/cbb.html", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    modelNotes: [
      "Single filer. Federal tax only; choose a state to add state income tax.",
      "FICA is Social Security 6.2% up to $184,500, Medicare 1.45%, and the 0.9% Additional Medicare tax above $200,000.",
    ],
  },
  {
    // 2026-27 UK — personal allowance £12,570 (frozen until 2028)
    // Source: gov.uk/income-tax-rates (current year 6 Apr 2026 – 5 Apr 2027)
    // Bands on total income: PA up to £12,570, Basic £12,571-£50,270,
    //   Higher £50,271-£125,140, Additional over £125,140
    // Brackets here are on TAXABLE income (after PA):
    //   Basic: 0-37,700 (= 50,270 - 12,570)
    //   Higher: 37,700-112,570 (= 125,140 - 12,570)
    //   Additional: over 112,570
    // NI Class 1: 8% between PT (£12,570 / £242 a week) and UEL (£50,270 / £967 a week), 2% above UEL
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
      { label: "GOV.UK Income Tax rates 2026 to 2027", url: "https://www.gov.uk/income-tax-rates", retrieved: RETRIEVED },
      { label: "GOV.UK Income Tax rates and allowances (current and past)", url: "https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past", retrieved: RETRIEVED },
      { label: "GOV.UK National Insurance rates 2026 to 2027", url: "https://www.gov.uk/national-insurance/how-much-you-pay", retrieved: RETRIEVED },
      { label: "GOV.UK rates and thresholds for employers 2026 to 2027", url: "https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026-27",
    allowanceRule: { type: "taper", threshold: 100000, rate: 0.5 },
    modelNotes: [
      "The personal allowance falls by £1 for every £2 earned above £100,000, which creates the 60% marginal band between £100,000 and £125,140.",
      "Employee National Insurance is 8% between £12,570 and £50,270 and 2% above.",
      "Scotland has different income tax bands; this model uses England, Wales and Northern Ireland.",
    ],
  },
  {
    // 2026 Canada federal — BPA $16,452
    // Source: canada.ca tax rates and T4127 122nd edition
    // Lowest rate 14% (full year; the 2025 blended 14.5% no longer applies)
    // CPP: 5.95% on earnings $3,500–$74,600
    // CPP2: 4.00% on earnings $74,600–$85,000
    // EI: 1.63% on earnings $0–$68,900
    slug: "canada",
    name: "Canada",
    currency: "CAD",
    currencySymbol: "$",
    personalAllowance: 16452,
    socialSecurityLabel: "CPP & EI Contributions",
    socialSecurityBrackets: [
      { min: 0, max: 3500, rate: 0.0163 },
      { min: 3500, max: 68900, rate: 0.0758 },
      { min: 68900, max: 74600, rate: 0.0595 },
      { min: 74600, max: 85000, rate: 0.04 },
    ],
    taxBrackets: [
      { min: 0, max: 58523, rate: 0.14 },
      { min: 58523, max: 117045, rate: 0.205 },
      { min: 117045, max: 181440, rate: 0.26 },
      { min: 181440, max: 258482, rate: 0.29 },
      { min: 258482, max: null, rate: 0.33 },
    ],
    sources: [
      { label: "CRA current year tax rates and income brackets (2026)", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html", retrieved: RETRIEVED },
      { label: "CRA T4127 Payroll Deductions Formulas, 122nd edition (1 January 2026)", url: "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html", retrieved: RETRIEVED },
      { label: "CRA CPP contribution rates, maximums and exemptions 2026", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html", retrieved: RETRIEVED },
      { label: "CRA EI premium rates and maximums 2026", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html", retrieved: RETRIEVED },
      { label: "Revenu Québec QPP / TP-1015.D 2026", url: "https://www.revenuquebec.ca/en/online-services/forms-and-publications/current-details/tp-1015-d-v/", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    provinces: ["ON", "BC", "QC", "AB", "MB", "SK", "NB", "NS", "PE", "NL", "NT", "NU", "YT"],
    deductSocialSecurityFromTaxBase: true,
    modelNotes: [
      "Federal tax uses the 2026 lowest rate of 14%. Provincial tax is added when you pick a province or territory.",
      "The federal basic personal amount tapers from $16,452 to $14,829 between $181,440 and $258,482 of net income; this model uses the maximum amount.",
      "Provincial surtaxes and most credits are not modelled; Ontario's surtax in particular can add tax above roughly $90,000.",
      "Quebec uses QPP 6.30% (plus 4% QPP2), QPIP 0.430% and the reduced 1.30% Quebec EI rate, and subtracts the 16.5% federal abatement. Other provinces use CPP and EI.",
    ],
  },
  {
    // 2026-27 Australia — 15% first taxable band from 1 July 2026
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
      { min: 18200, max: 45000, rate: 0.15 },
      { min: 45000, max: 135000, rate: 0.30 },
      { min: 135000, max: 190000, rate: 0.37 },
      { min: 190000, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "ATO tax rates – Australian residents 2026–27", url: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents/", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026-27",
    modelNotes: [
      "From 1 July 2026 the 16% band falls to 15%. Other thresholds are unchanged.",
      "From 1 July 2027 that band is legislated at 14%. This model keeps 15% because the current year on 5 December 2026 is 2026-27.",
      "The low income tax offset, the Medicare levy low-income exemption and the seniors offset are not modelled.",
      "The 2% Medicare levy is charged on all income in this model.",
    ],
  },
  {
    // 2026 Germany — exact §32a EStG (Grundfreibetrag €12,348)
    // Brackets kept for labels; tax is computed by germany-est.ts
    // Employee SS 21.75% to KV/PV BBG €69,750: RV 9.3% + AV 1.3% + KV 7.3%
    //   + half of 2.9% average Zusatzbeitrag (1.45%) + PV childless 2.4%
    // Then RV+AV 10.6% to pension BBG €101,400
    slug: "germany",
    name: "Germany",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "Sozialversicherung (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 69750, rate: 0.2175 },
      { min: 69750, max: 101400, rate: 0.106 },
    ],
    taxBrackets: [
      { min: 0, max: 12348, rate: 0.0 },
      { min: 12348, max: 17799, rate: 0.14 },
      { min: 17799, max: 69878, rate: 0.2397 },
      { min: 69878, max: 277825, rate: 0.42 },
      { min: 277825, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "§ 32a EStG Einkommensteuertarif 2026", url: "https://www.gesetze-im-internet.de/estg/__32a.html", retrieved: RETRIEVED },
      { label: "BMF: Die wichtigsten steuerlichen Änderungen 2026", url: "https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/das-aendert-sich-2026.html", retrieved: RETRIEVED },
      { label: "Deutsche Rentenversicherung Beitragsbemessungsgrenze 2026", url: "https://www.deutsche-rentenversicherung.de/DRV/DE/Experten/Arbeitgeber-und-Steuerberater/summa-summarum/Lexikon/B/beitragsbemessungsgrenze", retrieved: RETRIEVED },
      { label: "BMG / GKV-Spitzenverband: durchschnittlicher Zusatzbeitrag 2026 (2.9%)", url: "https://www.gkv-spitzenverband.de/krankenversicherung/kv_grundprinzipien/finanzierung/zusatzbeitrag/zusatzbeitrag.jsp", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    deductSocialSecurityFromTaxBase: true,
    modelNotes: [
      "Income tax uses the exact §32a EStG 2026 formula on zu versteuerndes Einkommen after employee social insurance, the €1,230 Werbungskostenpauschale and €36 Sonderausgabenpauschale. This is an annual assessment, not the monthly PAP Lohnsteuertabelle.",
      "Steuerklasse I is the default. II subtracts the €4,260 Entlastungsbetrag. III uses splitting. IV matches I for a single earner. V and VI omit the Grundfreibetrag (VI also omits Werbungskosten); those two are approximations without a spouse's income.",
      "Solidaritätszuschlag uses the €20,350 Freigrenze (€40,700 in Steuerklasse III) and the 11.9% Milderungszone. Church tax is 8% or 9% of Lohnsteuer when selected.",
      "The employee social-insurance rate is 21.75% up to the KV/PV ceiling of €69,750 (RV 9.3% + AV 1.3% + KV 7.3% + half of the 2.9% average Zusatzbeitrag + PV 2.4% for a childless employee), then 10.6% to the pension ceiling of €101,400. A specific Krankenkasse Zusatzbeitrag still differs from the 2.9% average.",
    ],
  },
  {
    // 2026 France — barème for 2025 income (declared 2026), indexed +0.9%
    // Source: service-public.gouv.fr F34328 / actualité A18045
    // Brackets are per part of quotient familial, on TOTAL income
    // 10% professional-expense deduction: min €509, cap €14,555 (revenus 2025)
    // PASS 2026: €48,060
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
      { min: 0, max: 11600, rate: 0.0 },
      { min: 11600, max: 29579, rate: 0.11 },
      { min: 29579, max: 84577, rate: 0.30 },
      { min: 84577, max: 181917, rate: 0.41 },
      { min: 181917, max: null, rate: 0.45 },
    ],
    sources: [
      { label: "Service-Public: calcul de l'impôt (barème 2026, revenus 2025)", url: "https://www.service-public.fr/particuliers/vosdroits/F34328", retrieved: RETRIEVED },
      { label: "Service-Public: tranches et taux d'imposition 2026", url: "https://www.service-public.fr/particuliers/actualites/A18045", retrieved: RETRIEVED },
      { label: "URSSAF plafonds de la Sécurité sociale 2026", url: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/plafonds-securite-sociale.html", retrieved: RETRIEVED },
      { label: "Service-Public F2302 cotisations salariales", url: "https://www.service-public.fr/particuliers/vosdroits/F2302", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    allowanceRule: { type: "percentage", rate: 0.1, cap: 14555, min: 509 },
    modelNotes: [
      "The barème 2026 applies to 2025 income declared in 2026. The 10% professional-expense deduction is capped at €14,555 (minimum €509) and is taken on salaire net imposable after deductible cotisations.",
      "The quotient familial is one part (single filer with no dependants).",
      "Employee social contributions follow the 2026 URSSAF stack for a non-cadre salarié: CSG 9.2% + CRDS 0.50% on 98.25% of gross (6.80% of CSG deductible), vieillesse 6.90% to the PASS of €48,060 plus 0.40% uncapped, Agirc-Arrco T1 3.15% + CEG 0.86% to PASS and T2 8.64% + CEG 1.08% to 8 PASS, CET 0.14% above PASS. Employee chômage is 0%. Cadre rates, Alsace-Moselle and mutuelle are not modelled.",
    ],
  },
  {
    // 2026 Ireland — standard rate band €44,000 (single), credits €2,000 + €2,000
    // USC 2026: 0.5% to €12,012, 2% to €28,700, 3% to €70,044, 8% above
    // PRSI Class A: 4.2% above €352/week (≈€18,304/year) until 30 Sep 2026;
    //   4.35% from 1 Oct 2026. Full-year blend (9×4.2% + 3×4.35%)/12 = 4.2375%.
    slug: "ireland",
    name: "Ireland",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "PRSI & USC",
    socialSecurityBrackets: [
      { min: 0, max: 12012, rate: 0.005 },
      { min: 12012, max: 18304, rate: 0.02 },
      { min: 18304, max: 28700, rate: 0.062375 },
      { min: 28700, max: 70044, rate: 0.072375 },
      { min: 70044, max: null, rate: 0.122375 },
    ],
    taxBrackets: [
      { min: 0, max: 44000, rate: 0.20 },
      { min: 44000, max: null, rate: 0.40 },
    ],
    sources: [
      { label: "Revenue Ireland tax rates, bands and reliefs 2026", url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx?year=2026", retrieved: RETRIEVED },
      { label: "Revenue Ireland standard USC rates 2026", url: "https://www.revenue.ie/en/jobs-and-pensions/usc/standard-rates-thresholds.aspx", retrieved: RETRIEVED },
      { label: "Department of Social Protection PRSI Class A rates", url: "https://www.gov.ie/en/department-of-social-protection/publications/prsi-class-a-rates/", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    taxCredit: 4000,
    modelNotes: [
      "Income tax is 20% on the first €44,000 and 40% above that, minus the €4,000 combined personal and PAYE credits.",
      "PRSI and USC are combined into one deduction; the €352 weekly PRSI exemption is approximated at €18,304 a year, so PRSI is not charged on the first €18,304.",
      "Employee PRSI is 4.2% until 30 September 2026 and 4.35% from 1 October 2026. This model uses the 2026 full-year blend of 4.2375%. Budget 2027 raised the 2027 standard-rate band to €46,500; this model keeps the 2026 band of €44,000.",
    ],
  },
  {
    // 2026 Netherlands Box 1 — combined income tax + social insurance in brackets
    // Source: belastingdienst.nl Box 1 tarieven 2026
    // First bracket includes 27.65% volksverzekeringen
    slug: "netherlands",
    name: "Netherlands",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "Sociale Verzekeringen (Social Insurance)",
    socialSecurityBrackets: [],
    taxBrackets: [
      { min: 0, max: 38883, rate: 0.3575 },
      { min: 38883, max: 78426, rate: 0.3756 },
      { min: 78426, max: null, rate: 0.495 },
    ],
    sources: [
      { label: "Belastingdienst Box 1 tarieven 2026", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1", retrieved: RETRIEVED },
      { label: "Belastingdienst heffingskortingen 2026", url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/heffingskortingen", retrieved: RETRIEVED },
      { label: "Belastingdienst tabel arbeidskorting 2026", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    modelNotes: [
      "Algemene heffingskorting 2026 is €3,115, full until €29,736, then phasing out at 6.398% to €78,426. Arbeidskorting uses the 2026 table (8.324% / 31.009% / 1.950% / −6.510%) and reaches zero at €132,920. Both are for under AOW-age and are non-refundable against Box 1.",
      "The first bracket includes the 27.65% national insurance contribution, which is why no separate social security line appears. The income-dependent combination credit is not modelled.",
    ],
  },
  {
    // 2026 Spain — combined national + regional general / withholding scale
    // State half of IRPF is 9.5/12/15/18.5/22.5/24.5; the combined general scale used for withholding is unchanged at 19/24/30/37/45/47
    // Personal minimum €5,550
    // Employee SS: 6.5% (4.70% common + 1.55% unemployment + 0.10% training + 0.15% MEI) up to €5,101.20/month (€61,214.40/year)
    slug: "spain",
    name: "Spain",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 5550,
    socialSecurityLabel: "Seguridad Social (Social Security)",
    socialSecurityBrackets: [
      { min: 0, max: 61214.4, rate: 0.065 },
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
      { label: "AEAT: algoritmo de retenciones del trabajo personal IRPF 2026", url: "https://sede.agenciatributaria.gob.es/Sede/Retenciones.shtml", retrieved: RETRIEVED },
      { label: "AEAT: escala de retención IRPF 2026 (algoritmo)", url: "https://sede.agenciatributaria.gob.es/static_files/Sede/Programas_ayuda/Retenciones/2026/ALGORITMO_2026.pdf", retrieved: RETRIEVED },
      { label: "Seguridad Social contribution bases 2026 (Orden PJC/297/2026)", url: "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/10721/10957/9932/4327/4328", retrieved: RETRIEVED },
      { label: "Seguridad Social contribution rates 2026", url: "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/10721/10957/9932/4315", retrieved: RETRIEVED },
      { label: "Hacienda Capítulo IV tributación autonómica 2026", url: "https://www.hacienda.gob.es/Documentacion/Publico/DGfinanciacionTerritorial/Tributacion_autonomica_2026.pdf", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    modelNotes: [
      "Default tax uses the AEAT combined general / withholding scale (19/24/30/37/45/47). Pick Madrid, Catalonia, Andalusia or Valencia to split the state scale (9.5/12/15/18.5/22.5/24.5) from that region's 2026 autonomous tariff.",
      "The personal minimum is €5,550 (state). Madrid, Andalusia and Valencia use a higher regional mínimo on the autonomous quota. Family and descendant mínimos are not modelled.",
    ],
  },
  {
    // 2026 Italy — IRPEF: legge di bilancio 2026 cut the middle rate from 35% to 33%
    // INPS: 9.19% up to €56,224, +1% above that, ceiling €122,295
    slug: "italy",
    name: "Italy",
    currency: "EUR",
    currencySymbol: "\u20AC",
    personalAllowance: 0,
    socialSecurityLabel: "INPS (Contributi Previdenziali)",
    socialSecurityBrackets: [
      { min: 0, max: 56224, rate: 0.0919 },
      { min: 56224, max: 122295, rate: 0.1019 },
    ],
    taxBrackets: [
      { min: 0, max: 28000, rate: 0.23 },
      { min: 28000, max: 50000, rate: 0.33 },
      { min: 50000, max: null, rate: 0.43 },
    ],
    sources: [
      { label: "Agenzia delle Entrate: aliquote e calcolo dell'Irpef", url: "https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef", retrieved: RETRIEVED },
      { label: "INPS Circolare n. 6/2026 (aliquota aggiuntiva 1%)", url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/01/Circolare_15151/Allegati/16546_Circolare-numero-6-del-30-01-2026.pdf", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    deductSocialSecurityFromTaxBase: true,
    modelNotes: [
      "Employee IRPEF uses the 23/33/43 scale after deductible INPS. Detrazione lavoro dipendente (TUIR art. 13) is applied: €1,955 up to €15,000, then the statutory phase-down to €50,000, with a €690 full-year floor and the extra €65 between €25,000 and €35,000. That credit is the no-tax area for low employment income.",
      "The 2026 Budget Law cut the middle IRPEF rate from 35% to 33% (cuneo fiscale). The €200,000 measure is a €440 cut to 19% oneri detraibili, not extra salary tax, so a wages-only return does not add it.",
      "INPS is 9.19% up to €56,224, 10.19% to the €122,295 ceiling, and stops above it. Regional addizionali are not modelled.",
    ],
  },
  {
    // Tax year 2026-27 India default (new) regime — slabs unchanged from FY 2025-26
    // Source: Income-tax Act 2025 s.202 / Finance Act 2026
    // Standard deduction ₹75,000 for salaried — modeled as personalAllowance
    // Rebate (formerly 87A, now s.156): up to ₹60,000 where total income ≤ ₹12,00,000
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
      { label: "Income Tax India: Budget 2026 memorandum (s.202 rates)", url: "https://www.incometaxindia.gov.in/documents/81799/11848482/memo-2026.pdf", retrieved: RETRIEVED },
      { label: "Income Tax Department: new tax regime (FY 2026-27)", url: "https://www.incometax.gov.in/iec/foportal/", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026-27",
    rebate: { taxableIncomeLimit: 1200000, maxRebate: 60000 },
    taxOnTaxRate: 0.04,
    modelNotes: [
      "The standard deduction of ₹75,000 for salaried employees is modelled as a personal allowance.",
      "The default new-regime rebate (up to ₹60,000 where total income after the standard deduction is ₹12 lakh or less) is applied. Marginal relief just above ₹12 lakh is not modelled.",
      "Surcharge is 10% above ₹50 lakh, 15% above ₹1 crore and 25% above ₹2 crore under the new regime, with statutory marginal relief so tax plus surcharge cannot exceed tax at the previous threshold plus the extra income. Health and education cess of 4% is applied after surcharge.",
      "EPF (Employee Provident Fund) is modelled at 12% of salary, capped at ₹1,80,000 per year; the statutory 12% is on basic wages, which this engine does not split out.",
    ],
  },
  {
    // Singapore YA 2026 resident rates (unchanged from YA 2024 onwards)
    // CPF employee 20%; annual wage ceiling $102,000 (OW ceiling $8,000/month from 1 Jan 2026)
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
      { label: "IRAS individual income tax rates (from YA 2024)", url: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates", retrieved: RETRIEVED },
      { label: "CPF Board: CPF-related changes in 2026", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "YA 2026",
    deductSocialSecurityFromTaxBase: true,
    modelNotes: [
      "Chargeable income uses only the CPF deduction; personal reliefs such as the earned income relief are not modelled.",
      "CPF is 20% of wages up to the $102,000 annual ceiling. The monthly ordinary-wage ceiling is $8,000 from 1 January 2026.",
    ],
  },
  {
    // 2026 Brazil — IRPF annual table (exercício 2027 / ano-calendário 2026)
    // INSS monthly table × 12 from Portaria MPS/MF 13/2026
    slug: "brazil",
    name: "Brazil",
    currency: "BRL",
    currencySymbol: "R$",
    personalAllowance: 0,
    socialSecurityLabel: "INSS (Social Security)",
    socialSecurityBrackets: [
      { min: 0, max: 19452, rate: 0.075 },
      { min: 19452, max: 34834.08, rate: 0.09 },
      { min: 34834.08, max: 52251.24, rate: 0.12 },
      { min: 52251.24, max: 101706.6, rate: 0.14 },
    ],
    taxBrackets: [
      { min: 0, max: 29145.6, rate: 0.0 },
      { min: 29145.6, max: 33919.8, rate: 0.075 },
      { min: 33919.8, max: 45012.6, rate: 0.15 },
      { min: 45012.6, max: 55976.16, rate: 0.225 },
      { min: 55976.16, max: null, rate: 0.275 },
    ],
    sources: [
      { label: "Receita Federal IRPF tables 2026", url: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026", retrieved: RETRIEVED },
      { label: "Lei nº 15.270, de 26 de novembro de 2025 (redução IRPF)", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm", retrieved: RETRIEVED },
      { label: "INSS tabela de contribuição mensal 2026", url: "https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    allowanceRule: { type: "percentage", rate: 0.2, cap: 17640, min: 0 },
    taxReduction: {
      zeroUntil: 60000,
      fadeUntil: 88200,
      fadeIntercept: 8429.73,
      fadeSlope: 0.095575,
    },
    modelNotes: [
      "The annual INSS table is the monthly 2026 table multiplied by 12; contributions stop at the R$101,706.60 annual ceiling.",
      "Income tax uses the official annual table plus the simplified 20% deduction (capped at R$17,640) and the Lei 15.270 annual reduction, which zeroes tax on taxable pay up to R$60,000 (R$5,000 a month) and fades to zero at R$88,200.",
      "Itemised deductions in place of the simplified 20% are not modelled.",
    ],
  },
  {
    // 2026 Mexico — ISR annual tarifa, Anexo 8 RMF 2026 (DOF 28 Dec 2025), arts. 97 and 152 LISR
    // Employment subsidy ~MXN 535.65/month, income limit MXN 11,492.66/month
    // IMSS worker: 2.375% of SBC to 25 UMA plus 0.40% of SBC above 3 UMA
    // (computed in mexico-imss.ts; brackets below are unused by the engine)
    slug: "mexico",
    name: "Mexico",
    currency: "MXN",
    currencySymbol: "$",
    personalAllowance: 0,
    socialSecurityLabel: "IMSS (Social Security)",
    socialSecurityBrackets: [
      { min: 0, max: 1069866, rate: 0.02875 },
    ],
    taxBrackets: [
      { min: 0, max: 10135.11, rate: 0.0192 },
      { min: 10135.11, max: 86022.11, rate: 0.064 },
      { min: 86022.11, max: 151176.19, rate: 0.1088 },
      { min: 151176.19, max: 175735.66, rate: 0.16 },
      { min: 175735.66, max: 210403.69, rate: 0.1792 },
      { min: 210403.69, max: 424353.97, rate: 0.2136 },
      { min: 424353.97, max: 668840.14, rate: 0.2352 },
      { min: 668840.14, max: 1276925.98, rate: 0.3 },
      { min: 1276925.98, max: 1702567.97, rate: 0.32 },
      { min: 1702567.97, max: 5107703.92, rate: 0.34 },
      { min: 5107703.92, max: null, rate: 0.35 },
    ],
    sources: [
      { label: "SAT Anexo 8 RMF 2026 (tarifas ISR, DOF 28 Dec 2025)", url: "https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/documentos2026/rmf/anexos/Anexo-8-RMF-2026_DOF-28122025.pdf", retrieved: RETRIEVED },
      { label: "INEGI UMA 2026 (daily $117.31 from 1 Feb 2026)", url: "https://www.inegi.org.mx/temas/uma/", retrieved: RETRIEVED },
      { label: "DOF 9 Jan 2026: UMA daily $117.31, monthly $3,566.22, annual $42,794.64", url: "https://dof.gob.mx/nota_detalle.php?codigo=5778072&fecha=09/01/2026", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    lowIncomeCredit: { maxIncome: 137912, amount: 6428 },
    modelNotes: [
      "ISR brackets are the official 2026 annual tarifa in Anexo 8 (arts. 97 and 152 LISR), not the monthly withholding table multiplied by 12.",
      "The employment subsidy is modelled as a credit of about MXN 6,428 a year for income at or below MXN 137,912 (MXN 11,493 a month).",
      "IMSS worker contributions use the 2026 UMA (annual $42,794.64): 2.375% of SBC to 25 UMA plus 0.40% of SBC above 3 UMA. Infonavit and occupational-risk premiums are employer-only and are omitted.",
    ],
  },
  {
    // 2026 Japan — income tax rates unchanged; basic exemption raised for 令和8年分
    // Employment income deduction minimum ¥740,000, cap ¥1,950,000
    slug: "japan",
    name: "Japan",
    currency: "JPY",
    currencySymbol: "¥",
    personalAllowance: 0,
    socialSecurityLabel: "Social Insurance (Health + Pension + Employment)",
    socialSecurityBrackets: [
      { min: 0, max: 7800000, rate: 0.1469 },
      { min: 7800000, max: 16680000, rate: 0.0554 },
      { min: 16680000, max: null, rate: 0.005 },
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
      { label: "NTA No.2260 income tax rates", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm", retrieved: RETRIEVED },
      { label: "NTA No.1199 basic exemption (令和8年分)", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm", retrieved: RETRIEVED },
      { label: "NTA No.1410 employment income deduction", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm", retrieved: RETRIEVED },
      { label: "NTA No.2260 / reconstruction income tax 2.1%", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    deductSocialSecurityFromTaxBase: true,
    taxOnTaxRate: 0.021,
    modelNotes: [
      "The 令和8年分 基礎控除 is ¥1,040,000 when total income is ¥4.89 million or less, then ¥670,000 / ¥620,000 / ¥480,000 / ¥320,000 / ¥160,000 / ¥0.",
      "給与所得控除 follows NTA No.1410: ¥740,000 up to ¥2.2m, then 30%+¥80,000 / 20%+¥440,000 / 10%+¥1.1m, cap ¥1,950,000 above ¥8.5m.",
      "Social insurance is deducted from taxable income. Rates are an approximate Tokyo employee share (about 14.69%) and stop in stages: pension at ¥7.8m, health at ¥16.68m.",
      "The 2.1% reconstruction surtax is applied to national income tax. Inhabitant tax is on by default: 10% 所得割 after the ¥430,000 住民税基礎控除, plus ¥5,000 均等割/森林環境税, with a 5% 調整控除 on the ¥50,000 human-deduction gap. It is based on prior-year income; this model uses the current salary as a proxy.",
    ],
  },
  {
    // 2026 Poland — PIT 12%/32% with 3,600 PLN credit; solidarity 4% above 1,000,000 PLN
    // ZUS employee 13.71% up to 282,600 PLN (30 × 9,420)
    slug: "poland",
    name: "Poland",
    currency: "PLN",
    currencySymbol: "zł",
    personalAllowance: 3000,
    socialSecurityLabel: "ZUS (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 282600, rate: 0.1371 },
    ],
    healthContribution: { label: "Health contribution (NFZ)", rate: 0.09 },
    taxBrackets: [
      { min: 0, max: 120000, rate: 0.12 },
      { min: 120000, max: 1000000, rate: 0.32 },
      { min: 1000000, max: null, rate: 0.36 },
    ],
    sources: [
      { label: "Podatki.gov.pl PIT rates and limits", url: "https://www.podatki.gov.pl/podatki-osobiste/pit/stawki-i-limity", retrieved: RETRIEVED },
      { label: "Monitor Polski 2025 poz. 1206 (ZUS cap 2026)", url: "https://www.dziennikustaw.gov.pl/M2025000120601.pdf", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    taxCredit: 3600,
    deductSocialSecurityFromTaxBase: true,
    modelNotes: [
      "The 30,000 PLN tax-free amount is applied as a 3,600 PLN credit, which is how it works above the first bracket.",
      "Employee ZUS (13.71%) is deducted from the PIT base. The standard employee cost of earning (KUP) of 3,000 PLN a year is modelled as a personal allowance.",
      "The 9% health contribution is charged on gross minus ZUS and is not deductible from income tax.",
      "ZUS pension and disability stop at the 282,600 PLN annual cap; the health contribution has no cap.",
    ],
  },
  {
    // 2026 Switzerland — simplified federal + Zurich combined scale
    // AHV/IV/EO employee 5.3% (uncapped) + ALV 1.1% to CHF 148,200
    slug: "switzerland",
    name: "Switzerland (Zurich)",
    currency: "CHF",
    currencySymbol: "CHF",
    personalAllowance: 0,
    socialSecurityLabel: "AHV/IV/EO/ALV (Social Insurance)",
    socialSecurityBrackets: [
      { min: 0, max: 148200, rate: 0.064 },
      { min: 148200, max: null, rate: 0.053 },
    ],
    taxBrackets: [
      { min: 0, max: 15000, rate: 0.0 },
      { min: 15000, max: 30000, rate: 0.02 },
      { min: 30000, max: 50000, rate: 0.03 },
      { min: 50000, max: 100000, rate: 0.05 },
      { min: 100000, max: 200000, rate: 0.08 },
      { min: 200000, max: 400000, rate: 0.11 },
      { min: 400000, max: 800000, rate: 0.13 },
      { min: 800000, max: null, rate: 0.115 },
    ],
    sources: [
      { label: "ESTV Form 58c: direkte Bundessteuer natürliche Personen 2026", url: "https://www.estv.admin.ch/dam/de/sd-web/gnde9CmEsalK/dbst-tairfe-58c-2026-dfi.pdf", retrieved: RETRIEVED },
      { label: "ESTV Steuertarife zur direkten Bundessteuer", url: "https://www.estv.admin.ch/de/steuertarife-zur-direkten-bundessteuer", retrieved: RETRIEVED },
      { label: "BSV: Beiträge an die Sozialversicherungen (AHV/IV/EO 5.3%, ALV 1.1% to CHF 148,200)", url: "https://www.bsv.admin.ch/de/kmu-unternehmen", retrieved: RETRIEVED },
    ],
    lastUpdated: RETRIEVED,
    taxYear: "2026",
    modelNotes: [
      "The rate scale is a simplified federal-plus-Zurich schedule, not the official federal DBSt Form 58c step table. Other cantons differ, sometimes by several percentage points.",
      "Employee social insurance is AHV/IV/EO 5.3% with no ceiling plus ALV 1.1% up to CHF 148,200. Pension fund (BVG) and accident insurance (UVG) are not modelled.",
      "Church tax and wealth tax are not included.",
    ],
  },
];

export function getCountryBySlug(slug: string): Country | undefined {
  return countries.find((country) => country.slug === slug);
}
