/**
 * Germany Einkommensteuer 2026: exact §32a EStG formula, Solidaritätszuschlag,
 * Steuerklasse I–VI, church tax on Lohnsteuer.
 *
 * Sources (effective 1 January 2026):
 * - § 32a EStG Einkommensteuertarif:
 *   https://www.gesetze-im-internet.de/estg/__32a.html
 *   Grundfreibetrag €12,348. Zone 2: (914.51·y + 1,400)·y for zvE €12,349–€17,799.
 *   Zone 3: (173.10·z + 2,397)·z + 1,034.87 for €17,800–€69,878.
 *   Zone 4: 0.42x − 11,135.63 to €277,825. Zone 5: 0.45x − 19,470.38.
 *   zvE and the resulting tax are each rounded down to the next euro.
 * - BMF, Die wichtigsten steuerlichen Änderungen 2026:
 *   https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/das-aendert-sich-2026.html
 * - Solidaritätszuschlaggesetz: Freigrenze €20,350 of JBMG (single / SK I);
 *   €40,700 for splitting (SK III). Milderungszone 11.9% of (JBMG − Freigrenze)
 *   until 5.5% of JBMG. Effective 2021 law, 2026 Freigrenze from SolZG.
 * - Werbungskostenpauschale €1,230 (§ 9a EStG); Sonderausgabenpauschale €36.
 * - Entlastungsbetrag für Alleinerziehende SK II €4,260 (§ 24b EStG 2026).
 * - BMAS Beitragsbemessungsgrenzen 2026: KV/PV €69,750; RV/AV €101,400.
 *
 * This is an annual assessment on zvE, not the monthly PAP Lohnsteuertabelle.
 * BMF sample SK I / 0 children (Lohnsteuer): €30,000 → €2,406; €60,000 → €9,809;
 * €90,000 → €20,039. Those PAP figures use Vorsorgepauschale, so they can differ
 * from this annual model which deducts actual employee social insurance.
 */

export type GermanySteuerklasse = "I" | "II" | "III" | "IV" | "V" | "VI";

export const GERMANY_GFB = 12348;
export const GERMANY_ZONE2_END = 17799;
export const GERMANY_ZONE3_END = 69878;
export const GERMANY_ZONE4_END = 277825;
export const GERMANY_WERBUNGSKOSTEN = 1230;
export const GERMANY_SONDERAUSGABEN = 36;
export const GERMANY_SK_II_RELIEF = 4260;
export const GERMANY_SOLI_RATE = 0.055;
export const GERMANY_SOLI_FREIGRENZE = 20350;
export const GERMANY_SOLI_FREIGRENZE_SPLIT = 40700;
export const GERMANY_SOLI_MILDERUNG = 0.119;
export const GERMANY_KV_PV_BBG = 69750;
export const GERMANY_RV_AV_BBG = 101400;

/** Exact § 32a EStG 2026 on zu versteuerndes Einkommen. */
export function germanyParagraph32a(zve: number): number {
  const x = Math.floor(Math.max(0, zve));
  if (x <= GERMANY_GFB) return 0;
  if (x <= GERMANY_ZONE2_END) {
    const y = (x - GERMANY_GFB) / 10000;
    return Math.floor((914.51 * y + 1400) * y);
  }
  if (x <= GERMANY_ZONE3_END) {
    const z = (x - GERMANY_ZONE2_END) / 10000;
    return Math.floor((173.1 * z + 2397) * z + 1034.87);
  }
  if (x <= GERMANY_ZONE4_END) {
    return Math.floor(0.42 * x - 11135.63);
  }
  return Math.floor(0.45 * x - 19470.38);
}

export function germanySoli(jbst: number, splitting: boolean): number {
  if (jbst <= 0) return 0;
  const frei = splitting
    ? GERMANY_SOLI_FREIGRENZE_SPLIT
    : GERMANY_SOLI_FREIGRENZE;
  if (jbst <= frei) return 0;
  const full = jbst * GERMANY_SOLI_RATE;
  const milderung = (jbst - frei) * GERMANY_SOLI_MILDERUNG;
  return Math.min(full, milderung);
}

export function germanyZve(
  gross: number,
  employeeSocial: number,
  klasse: GermanySteuerklasse
): number {
  const werbung = klasse === "VI" ? 0 : GERMANY_WERBUNGSKOSTEN;
  let zve = Math.max(0, gross - employeeSocial - werbung - GERMANY_SONDERAUSGABEN);
  if (klasse === "II") {
    zve = Math.max(0, zve - GERMANY_SK_II_RELIEF);
  }
  return zve;
}

/**
 * Annual ESt for the selected Steuerklasse.
 * I and IV: §32a(zvE). II: §32a(zvE − €4,260). III: splitting 2×§32a(zvE/2).
 * V: no Grundfreibetrag, modelled as §32a(zvE + €12,348) — approximation when
 * the spouse uses SK III. VI: same as V without the Werbungskostenpauschale.
 */
export function germanyEstOnZve(
  zve: number,
  klasse: GermanySteuerklasse
): { est: number; splitting: boolean } {
  if (klasse === "III") {
    return { est: 2 * germanyParagraph32a(zve / 2), splitting: true };
  }
  if (klasse === "V" || klasse === "VI") {
    return { est: germanyParagraph32a(zve + GERMANY_GFB), splitting: false };
  }
  return { est: germanyParagraph32a(zve), splitting: false };
}

export interface GermanyTaxResult {
  zve: number;
  est: number;
  soli: number;
  churchTax: number;
  klasse: GermanySteuerklasse;
}

export function germanyAnnualTax(
  gross: number,
  employeeSocial: number,
  klasse: GermanySteuerklasse = "I",
  churchRate: 0 | 0.08 | 0.09 = 0
): GermanyTaxResult {
  const zve = germanyZve(gross, employeeSocial, klasse);
  const { est, splitting } = germanyEstOnZve(zve, klasse);
  const soli = germanySoli(est, splitting);
  const churchTax = est * churchRate;
  return { zve, est, soli, churchTax, klasse };
}
