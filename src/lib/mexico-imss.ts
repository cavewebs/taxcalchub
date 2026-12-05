/**
 * Mexico IMSS worker contributions 2026 vs UMA.
 *
 * Sources (effective 1 February 2026 for UMA; LSS rates ongoing):
 * - INEGI / DOF 9 January 2026: UMA daily $117.31, monthly $3,566.22,
 *   annual $42,794.64, in force 1 February 2026.
 *   https://dof.gob.mx/nota_detalle.php?codigo=5778072&fecha=09/01/2026
 *   https://www.inegi.org.mx/temas/uma/
 * - Ley del Seguro Social worker rates on SBC, capped at 25 UMA:
 *   EMP prestaciones en dinero 0.25%; pensionados 0.375%; invalidez y vida 0.625%;
 *   cesantía en edad avanzada y vejez 1.125%; EMP prestaciones en especie 0.40%
 *   of the excess of SBC over 3 UMA.
 *   https://www.imss.gob.mx/conoce-el-imss/normatividad
 *
 * Infonavit and Riesgos de Trabajo are employer-only and are omitted.
 * SBC is modelled as gross pay (no integrated-wage extras).
 */

export const MEXICO_UMA_DAILY_2026 = 117.31;
export const MEXICO_UMA_MONTHLY_2026 = 3566.22;
export const MEXICO_UMA_ANNUAL_2026 = 42794.64;
export const MEXICO_IMSS_CAP_UMA = 25;
export const MEXICO_IMSS_CAP = MEXICO_UMA_ANNUAL_2026 * MEXICO_IMSS_CAP_UMA;
export const MEXICO_IMSS_3_UMA = MEXICO_UMA_ANNUAL_2026 * 3;

const EMP_CASH = 0.0025;
const PENSIONERS = 0.00375;
const IV = 0.00625;
const CEAV = 0.01125;
const EMP_EXCESS = 0.004;
const FLAT = EMP_CASH + PENSIONERS + IV + CEAV; // 0.02375

export function mexicoImssWorker(gross: number): number {
  const sbc = Math.min(Math.max(0, gross), MEXICO_IMSS_CAP);
  const excess = Math.max(0, sbc - MEXICO_IMSS_3_UMA);
  return sbc * FLAT + excess * EMP_EXCESS;
}
