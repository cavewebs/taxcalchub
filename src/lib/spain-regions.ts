import {
  calculateTaxFromBrackets,
  type TaxBracket,
} from "@/lib/calculators";

/**
 * Spain IRPF 2026: state scale plus selected autonomous-community scales.
 *
 * Sources (exercise 2026):
 * - Hacienda, Capítulo IV tributación autonómica 2026 (updated 23 September 2026):
 *   https://www.hacienda.gob.es/Documentacion/Publico/DGfinanciacionTerritorial/Tributacion_autonomica_2026.pdf
 *   Madrid art. 1 TR D.Leg. 1/2010 (Ley 13/2023): 8.50 / 10.70 / 12.80 / 17.40 / 20.50
 *   at €13,362.22 / €19,004.63 / €35,425.68 / €57,320.40. Mínimo €5,956.65.
 *   Cataluña D.Leg. 1/2024 / DL 5/2025: 9.5–25.5% eight bands. Mínimo €5,550.
 *   Andalucía Ley 5/2021 / DL 7/2022: 9.5 / 12 / 15 / 18.5 / 22.5 at
 *   €13,000 / €21,100 / €35,200 / €60,000. Mínimo €5,790.
 *   Comunitat Valenciana Ley 5/2026 art. 18 (in force 2026): 8.80%–29.35%
 *   eleven bands. Mínimo €6,105.
 * - State half of IRPF (LIRPF): 9.5 / 12 / 15 / 18.5 / 22.5 / 24.5 at
 *   €12,450 / €20,200 / €35,200 / €60,000 / €300,000. Mínimo €5,550.
 *
 * Default "general" uses the AEAT combined withholding scale 19/24/30/37/45/47
 * (state + default regional halves). Family mínimos beyond the personal minimum
 * are not modelled.
 */

export type SpainRegion =
  | "general"
  | "madrid"
  | "catalonia"
  | "andalusia"
  | "valencia";

export const SPAIN_REGIONS: Array<{ id: SpainRegion; name: string }> = [
  { id: "general", name: "Escala general / retención" },
  { id: "madrid", name: "Madrid" },
  { id: "catalonia", name: "Cataluña" },
  { id: "andalusia", name: "Andalucía" },
  { id: "valencia", name: "Comunitat Valenciana" },
];

const STATE_BRACKETS: TaxBracket[] = [
  { min: 0, max: 12450, rate: 0.095 },
  { min: 12450, max: 20200, rate: 0.12 },
  { min: 20200, max: 35200, rate: 0.15 },
  { min: 35200, max: 60000, rate: 0.185 },
  { min: 60000, max: 300000, rate: 0.225 },
  { min: 300000, max: Infinity, rate: 0.245 },
];

const GENERAL_COMBINED: TaxBracket[] = [
  { min: 0, max: 12450, rate: 0.19 },
  { min: 12450, max: 20200, rate: 0.24 },
  { min: 20200, max: 35200, rate: 0.3 },
  { min: 35200, max: 60000, rate: 0.37 },
  { min: 60000, max: 300000, rate: 0.45 },
  { min: 300000, max: Infinity, rate: 0.47 },
];

const MADRID: TaxBracket[] = [
  { min: 0, max: 13362.22, rate: 0.085 },
  { min: 13362.22, max: 19004.63, rate: 0.107 },
  { min: 19004.63, max: 35425.68, rate: 0.128 },
  { min: 35425.68, max: 57320.4, rate: 0.174 },
  { min: 57320.4, max: Infinity, rate: 0.205 },
];

const CATALONIA: TaxBracket[] = [
  { min: 0, max: 12500, rate: 0.095 },
  { min: 12500, max: 22000, rate: 0.125 },
  { min: 22000, max: 33000, rate: 0.16 },
  { min: 33000, max: 53000, rate: 0.19 },
  { min: 53000, max: 90000, rate: 0.215 },
  { min: 90000, max: 120000, rate: 0.235 },
  { min: 120000, max: 175000, rate: 0.245 },
  { min: 175000, max: Infinity, rate: 0.255 },
];

const ANDALUSIA: TaxBracket[] = [
  { min: 0, max: 13000, rate: 0.095 },
  { min: 13000, max: 21100, rate: 0.12 },
  { min: 21100, max: 35200, rate: 0.15 },
  { min: 35200, max: 60000, rate: 0.185 },
  { min: 60000, max: Infinity, rate: 0.225 },
];

const VALENCIA: TaxBracket[] = [
  { min: 0, max: 12000, rate: 0.088 },
  { min: 12000, max: 22000, rate: 0.117 },
  { min: 22000, max: 32000, rate: 0.146 },
  { min: 32000, max: 42000, rate: 0.17 },
  { min: 42000, max: 52000, rate: 0.194 },
  { min: 52000, max: 62000, rate: 0.219 },
  { min: 62000, max: 72000, rate: 0.244 },
  { min: 72000, max: 100000, rate: 0.261 },
  { min: 100000, max: 150000, rate: 0.2735 },
  { min: 150000, max: 200000, rate: 0.2835 },
  { min: 200000, max: Infinity, rate: 0.2935 },
];

const REGIONAL_MIN: Record<SpainRegion, number> = {
  general: 5550,
  madrid: 5956.65,
  catalonia: 5550,
  andalusia: 5790,
  valencia: 6105,
};

const REGIONAL_BRACKETS: Record<SpainRegion, TaxBracket[]> = {
  general: GENERAL_COMBINED,
  madrid: MADRID,
  catalonia: CATALONIA,
  andalusia: ANDALUSIA,
  valencia: VALENCIA,
};

export const SPAIN_STATE_MINIMUM = 5550;

export function spainIrpf(
  taxBase: number,
  region: SpainRegion = "general"
): { total: number; state: number; regional: number; region: SpainRegion } {
  if (region === "general") {
    const total = calculateTaxFromBrackets(
      taxBase,
      GENERAL_COMBINED,
      SPAIN_STATE_MINIMUM
    );
    return { total, state: total, regional: 0, region };
  }
  const state = calculateTaxFromBrackets(
    taxBase,
    STATE_BRACKETS,
    SPAIN_STATE_MINIMUM
  );
  const regional = calculateTaxFromBrackets(
    taxBase,
    REGIONAL_BRACKETS[region],
    REGIONAL_MIN[region]
  );
  return { total: state + regional, state, regional, region };
}

export function spainRegionLabel(region: SpainRegion | undefined): string | undefined {
  if (!region || region === "general") return undefined;
  return SPAIN_REGIONS.find((item) => item.id === region)?.name;
}
