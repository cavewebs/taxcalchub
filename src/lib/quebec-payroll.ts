/**
 * Quebec employee payroll 2026: QPP, QPIP, Quebec EI, and the federal abatement.
 *
 * Sources (effective 1 January 2026):
 * - Revenu Québec, QPP contribution rates 2026:
 *   https://www.revenuquebec.ca/en/online-services/forms-and-publications/current-details/tp-1015-d-v/
 *   Employee 6.30% of (pensionable − $3,500) to YMPE $74,600 (5.3% base + 1% first
 *   additional); 4% second additional on $74,600–$85,000 (YAMPE).
 * - QPIP 0.430% to $103,000:
 *   https://www.rqap.gouv.qc.ca/en/about-the-plan/information-for-employers
 * - CRA, Quebec EI employee rate 1.30% to $68,900 (reduced vs 1.63% rest of Canada):
 *   https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html
 * - CRA T4032-QC 2026: Quebec abatement 16.5% of basic federal tax.
 *   https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4032-payroll-deductions-tables.html
 */

export const QC_YMPE = 74600;
export const QC_YAMPE = 85000;
export const QC_BASIC_EXEMPTION = 3500;
export const QC_QPP_RATE = 0.063;
export const QC_QPP2_RATE = 0.04;
export const QC_QPIP_RATE = 0.0043;
export const QC_QPIP_MAX = 103000;
export const QC_EI_RATE = 0.013;
export const QC_EI_MAX = 68900;
export const QC_FEDERAL_ABATEMENT = 0.165;

export function quebecEmployeeSocial(gross: number): number {
  const pay = Math.max(0, gross);
  const qpp =
    pay <= QC_BASIC_EXEMPTION
      ? 0
      : (Math.min(pay, QC_YMPE) - QC_BASIC_EXEMPTION) * QC_QPP_RATE;
  const qpp2 = Math.max(0, Math.min(pay, QC_YAMPE) - QC_YMPE) * QC_QPP2_RATE;
  const qpip = Math.min(pay, QC_QPIP_MAX) * QC_QPIP_RATE;
  const ei = Math.min(pay, QC_EI_MAX) * QC_EI_RATE;
  return qpp + qpp2 + qpip + ei;
}

export function quebecAbatement(federalTax: number): number {
  return federalTax * QC_FEDERAL_ABATEMENT;
}
