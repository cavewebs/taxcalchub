/**
 * Netherlands Box 1 heffingskortingen for 2026, onder AOW-leeftijd.
 *
 * Sources (effective 1 January 2026):
 * - Belastingdienst, Heffingskortingen 2026 (FISIN):
 *   https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/heffingskortingen
 *   algemene heffingskorting max €3,115; full until €29,736; then 6.398% phase-out to €78,426.
 * - Belastingdienst, Tabel arbeidskorting 2026:
 *   https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026
 *   8.324% to €11,965; €996 + 31.009% to €25,845; €5,300 + 1.950% to €45,592;
 *   €5,685 − 6.510% to €132,920.
 * - Cijferbijlage loonheffingen 2026 (Nieuwsbrief Loonheffingen, 16 December 2025):
 *   https://odb.belastingdienst.nl/wp-content/uploads/2025/12/Cijferbijlage-2026-bij-Nieuwsbrief-LH-LH-209-1B61FD_TG.pdf
 *
 * Credits are non-refundable against Box 1 tax. This module does not model
 * the inkomensafhankelijke combinatiekorting or AOW-age rates.
 */

export const NL_AHK_MAX = 3115;
export const NL_AHK_FULL_UNTIL = 29736;
export const NL_AHK_PHASE_RATE = 0.06398;
export const NL_AHK_ZERO_FROM = 78426;

export const NL_AK_T1_RATE = 0.08324;
export const NL_AK_T1_UNTIL = 11965;
export const NL_AK_T2_BASE = 996;
export const NL_AK_T2_RATE = 0.31009;
export const NL_AK_T2_UNTIL = 25845;
export const NL_AK_T3_BASE = 5300;
export const NL_AK_T3_RATE = 0.0195;
export const NL_AK_T3_UNTIL = 45592;
export const NL_AK_T4_BASE = 5685;
export const NL_AK_T4_RATE = 0.0651;
export const NL_AK_ZERO_FROM = 132920;

/** Algemene heffingskorting 2026 on Box 1 income (onder AOW). */
export function algemeneHeffingskorting(box1Income: number): number {
  if (box1Income <= 0) return NL_AHK_MAX;
  if (box1Income <= NL_AHK_FULL_UNTIL) return NL_AHK_MAX;
  if (box1Income >= NL_AHK_ZERO_FROM) return 0;
  return Math.max(
    0,
    NL_AHK_MAX - (box1Income - NL_AHK_FULL_UNTIL) * NL_AHK_PHASE_RATE
  );
}

/** Arbeidskorting 2026 on labour income (onder AOW, full-year employee). */
export function arbeidskorting(labourIncome: number): number {
  if (labourIncome <= 0) return 0;
  if (labourIncome <= NL_AK_T1_UNTIL) return labourIncome * NL_AK_T1_RATE;
  if (labourIncome <= NL_AK_T2_UNTIL) {
    return NL_AK_T2_BASE + (labourIncome - NL_AK_T1_UNTIL) * NL_AK_T2_RATE;
  }
  if (labourIncome <= NL_AK_T3_UNTIL) {
    return NL_AK_T3_BASE + (labourIncome - NL_AK_T2_UNTIL) * NL_AK_T3_RATE;
  }
  if (labourIncome >= NL_AK_ZERO_FROM) return 0;
  return Math.max(
    0,
    NL_AK_T4_BASE - (labourIncome - NL_AK_T3_UNTIL) * NL_AK_T4_RATE
  );
}

/** Non-refundable Box 1 credits for a salary-only return. */
export function netherlandsBox1Credits(gross: number): {
  algemeneHeffingskorting: number;
  arbeidskorting: number;
  total: number;
} {
  const ahk = algemeneHeffingskorting(gross);
  const ak = arbeidskorting(gross);
  return {
    algemeneHeffingskorting: ahk,
    arbeidskorting: ak,
    total: ahk + ak,
  };
}

export function netherlandsBox1Tax(box1Tax: number, gross: number): number {
  return Math.max(0, box1Tax - netherlandsBox1Credits(gross).total);
}
