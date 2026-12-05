/**
 * Italy IRPEF employee credit (detrazione lavoro dipendente) 2026.
 *
 * Sources:
 * - Agenzia delle Entrate, Aliquote e calcolo dell'Irpef (updated 13 January 2026):
 *   https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef
 *   23% / 33% / 43%. Legge 199/2025 art. 1 cc. 3-4 cut the middle rate from 35% to 33%
 *   (the 2026 cuneo fiscale measure for IRPEF). Effective 1 January 2026.
 * - TUIR art. 13 detrazione per redditi di lavoro dipendente, as confirmed in
 *   Circolare 4/E of 2025 (unchanged for 2026):
 *   https://www.agenziaentrate.gov.it/portale/documents/20143/8238664/Circolare+n.+4+del+13+marzo+2025.pdf
 *   R ≤ €15,000: €1,955 (no-tax area about €8,500 of employment income);
 *   €15,000–€28,000: €1,910 + €1,190 × (28,000−R)/13,000;
 *   €28,000–€50,000: €1,910 × (50,000−R)/22,000;
 *   above €50,000: 0. Minimum €690 for a full year. Extra €65 if €25,000 < R ≤ €35,000.
 *
 * The €200,000 “clawback” in legge 199/2025 is a €440 cut to 19% oneri detraibili,
 * not an add-on to salary IRPEF. A salary-only return has no oneri, so it is not
 * applied here.
 */

export const ITALY_DETRAZIONE_FULL_YEAR_MIN = 690;
export const ITALY_DETRAZIONE_LOW = 1955;
export const ITALY_DETRAZIONE_MID_BASE = 1910;
export const ITALY_DETRAZIONE_MID_EXTRA = 1190;
export const ITALY_DETRAZIONE_BAND_15K = 15000;
export const ITALY_DETRAZIONE_BAND_28K = 28000;
export const ITALY_DETRAZIONE_BAND_50K = 50000;
export const ITALY_DETRAZIONE_PLUS_65_FROM = 25000;
export const ITALY_DETRAZIONE_PLUS_65_TO = 35000;

/**
 * Detrazione lavoro dipendente on reddito complessivo R (salary minus deductible INPS).
 */
export function detrazioneLavoroDipendente(redditoComplessivo: number): number {
  const r = Math.max(0, redditoComplessivo);
  let credit = 0;
  if (r <= ITALY_DETRAZIONE_BAND_15K) {
    credit = ITALY_DETRAZIONE_LOW;
  } else if (r <= ITALY_DETRAZIONE_BAND_28K) {
    credit =
      ITALY_DETRAZIONE_MID_BASE +
      ITALY_DETRAZIONE_MID_EXTRA *
        ((ITALY_DETRAZIONE_BAND_28K - r) / 13000);
  } else if (r <= ITALY_DETRAZIONE_BAND_50K) {
    credit =
      ITALY_DETRAZIONE_MID_BASE *
      ((ITALY_DETRAZIONE_BAND_50K - r) / 22000);
  }
  if (r > ITALY_DETRAZIONE_PLUS_65_FROM && r <= ITALY_DETRAZIONE_PLUS_65_TO) {
    credit += 65;
  }
  if (credit > 0) {
    credit = Math.max(credit, ITALY_DETRAZIONE_FULL_YEAR_MIN);
  }
  return credit;
}

export function italyIrpefAfterCredits(
  grossTax: number,
  redditoComplessivo: number
): number {
  return Math.max(0, grossTax - detrazioneLavoroDipendente(redditoComplessivo));
}
