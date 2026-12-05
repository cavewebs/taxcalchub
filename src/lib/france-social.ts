/**
 * France salarié social contributions 2026 (non-cadre, private sector, 1 part).
 *
 * Sources (effective 1 January 2026):
 * - URSSAF, Plafonds de la Sécurité sociale 2026:
 *   https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/plafonds-securite-sociale.html
 *   PASS €48,060; PMSS €4,005.
 * - Service-Public F2302, cotisations salariales:
 *   https://www.service-public.fr/particuliers/vosdroits/F2302
 *   Vieillesse plafonnée 6.90% to PASS; déplafonnée 0.40%; chômage employee 0%.
 * - URSSAF CSG/CRDS: 9.2% CSG + 0.50% CRDS on 98.25% of gross up to 4 PASS
 *   (100% above). Of CSG, 6.80% is deductible from IR, 2.40% is not.
 * - Agirc-Arrco circulaire 2025-16 (rates 2026):
 *   T1 3.15% + CEG 0.86% to PASS; T2 8.64% + CEG 1.08% PASS to 8 PASS;
 *   CET 0.14% on T1+T2 if salary exceeds PASS.
 *
 * IR tax base: salaire net imposable = gross − deductible cotisations
 * (vieillesse, Agirc-Arrco, CEG, CET, CSG déductible), then 10% frais
 * professionnels (min €509, cap €14,555).
 */

export const FRANCE_PASS = 48060;
export const FRANCE_PASS_4 = FRANCE_PASS * 4;
export const FRANCE_PASS_8 = FRANCE_PASS * 8;
export const FRANCE_CSG_DEDUCTIBLE = 0.068;
export const FRANCE_CSG_NON_DEDUCTIBLE = 0.024;
export const FRANCE_CRDS = 0.005;
export const FRANCE_CSG_BASE_ABATEMENT = 0.9825;
export const FRANCE_VIEILLESSE_PLAF = 0.069;
export const FRANCE_VIEILLESSE_DEPLAF = 0.004;
export const FRANCE_AGIRC_T1 = 0.0315;
export const FRANCE_CEG_T1 = 0.0086;
export const FRANCE_AGIRC_T2 = 0.0864;
export const FRANCE_CEG_T2 = 0.0108;
export const FRANCE_CET = 0.0014;
export const FRANCE_FRAIS_RATE = 0.1;
export const FRANCE_FRAIS_MIN = 509;
export const FRANCE_FRAIS_CAP = 14555;

export interface FranceSocialResult {
  total: number;
  deductible: number;
  csgCrds: number;
  retraite: number;
  complementaire: number;
}

function csgCrdsBase(gross: number): number {
  if (gross <= FRANCE_PASS_4) return gross * FRANCE_CSG_BASE_ABATEMENT;
  return FRANCE_PASS_4 * FRANCE_CSG_BASE_ABATEMENT + (gross - FRANCE_PASS_4);
}

export function franceEmployeeSocial(gross: number): FranceSocialResult {
  const pay = Math.max(0, gross);
  const t1 = Math.min(pay, FRANCE_PASS);
  const t2 = Math.max(0, Math.min(pay, FRANCE_PASS_8) - FRANCE_PASS);
  const baseCsg = csgCrdsBase(pay);

  const csgDeductible = baseCsg * FRANCE_CSG_DEDUCTIBLE;
  const csgNonDeductible = baseCsg * FRANCE_CSG_NON_DEDUCTIBLE;
  const crds = baseCsg * FRANCE_CRDS;
  const csgCrds = csgDeductible + csgNonDeductible + crds;

  const vieillessePlaf = t1 * FRANCE_VIEILLESSE_PLAF;
  const vieillesseDeplaf = pay * FRANCE_VIEILLESSE_DEPLAF;
  const retraite = vieillessePlaf + vieillesseDeplaf;

  const agircT1 = t1 * FRANCE_AGIRC_T1;
  const cegT1 = t1 * FRANCE_CEG_T1;
  const agircT2 = t2 * FRANCE_AGIRC_T2;
  const cegT2 = t2 * FRANCE_CEG_T2;
  const cet = pay > FRANCE_PASS ? (t1 + t2) * FRANCE_CET : 0;
  const complementaire = agircT1 + cegT1 + agircT2 + cegT2 + cet;

  const deductible = csgDeductible + retraite + complementaire;
  const total = csgCrds + retraite + complementaire;

  return { total, deductible, csgCrds, retraite, complementaire };
}

export function franceFraisProfessionnels(netImposable: number): number {
  if (netImposable <= 0) return 0;
  return Math.min(
    Math.max(netImposable * FRANCE_FRAIS_RATE, FRANCE_FRAIS_MIN),
    FRANCE_FRAIS_CAP
  );
}
