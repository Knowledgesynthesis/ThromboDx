// Pure scoring functions. Every threshold here is taken from the cited derivation paper
// or guideline (see src/data/references.ts) and is covered by src/lib/scores.test.ts.

export type Band = 'low' | 'intermediate' | 'high';

/* ------------------------------------------------------------------ */
/* PLASMIC score (Bendapudi 2017) — adults with suspected TMA          */
/* Risk bands as tabulated in ISTH 2020 diagnosis guideline, Table 1. */
/* ------------------------------------------------------------------ */
export interface PlasmicInput {
  plateletsUnder30: boolean;
  hemolysis: boolean; // retic >2.5%, undetectable haptoglobin, or indirect bilirubin >2 mg/dL
  noActiveCancer: boolean; // no cancer treated within the past year
  noTransplant: boolean; // no solid-organ or stem-cell transplant
  mcvUnder90: boolean;
  inrUnder1_5: boolean;
  creatinineUnder2: boolean; // <2.0 mg/dL (177 µmol/L)
}

export function plasmicScore(i: PlasmicInput) {
  const score = Object.values(i).filter(Boolean).length;
  const band: Band = score >= 6 ? 'high' : score === 5 ? 'intermediate' : 'low';
  const risk =
    band === 'high'
      ? 'about 62–82% chance of ADAMTS13 ≤10%'
      : band === 'intermediate'
        ? 'about 5–24% chance of ADAMTS13 ≤10%'
        : 'about 0–4% chance of ADAMTS13 ≤10%';
  return { score, band, risk };
}

/* ------------------------------------------------------------------ */
/* French TMA score (Coppo 2010), as used for pretest probability by   */
/* ISTH 2020: platelets <30 and creatinine ≤2.26 mg/dL (200 µmol/L).   */
/* ------------------------------------------------------------------ */
export interface FrenchInput {
  plateletsUnder30: boolean;
  creatinineAtMost2_26: boolean;
}

export function frenchScore(i: FrenchInput) {
  const score = Number(i.plateletsUnder30) + Number(i.creatinineAtMost2_26);
  const band: Band = score === 2 ? 'high' : score === 1 ? 'intermediate' : 'low';
  return { score, band };
}

/* ------------------------------------------------------------------ */
/* ISTH overt DIC score, 2025 revision (Iba 2025)                      */
/* D-dimer is entered as a multiple of the assay's upper limit of      */
/* normal so the score works with any D-dimer unit.                    */
/* ------------------------------------------------------------------ */
export interface OvertDicInput {
  platelets: number; // ×10⁹/L
  dDimerTimesUln: number; // patient D-dimer ÷ assay upper limit of normal
  ptProlongationSec: number; // seconds above the upper limit of normal
  fibrinogenGL: number; // g/L
}

export function overtDicPoints(i: OvertDicInput) {
  const platelets = i.platelets < 50 ? 2 : i.platelets < 100 ? 1 : 0;
  const dDimer = i.dDimerTimesUln > 7 ? 3 : i.dDimerTimesUln > 3 ? 2 : 0;
  const pt = i.ptProlongationSec >= 6 ? 2 : i.ptProlongationSec >= 3 ? 1 : 0;
  const fibrinogen = i.fibrinogenGL < 1 ? 1 : 0;
  return { platelets, dDimer, pt, fibrinogen };
}

export function overtDicScore(i: OvertDicInput) {
  const points = overtDicPoints(i);
  const score = points.platelets + points.dDimer + points.pt + points.fibrinogen;
  return { score, points, overt: score >= 5 };
}

/* ------------------------------------------------------------------ */
/* Sepsis-induced coagulopathy (SIC) score (Iba 2019)                  */
/* ------------------------------------------------------------------ */
export interface SicInput {
  platelets: number; // ×10⁹/L
  inr: number;
  sofa4: number; // sum of respiratory, cardiovascular, hepatic and renal SOFA
}

export function sicScore(i: SicInput) {
  const platelets = i.platelets < 100 ? 2 : i.platelets < 150 ? 1 : 0;
  const inr = i.inr > 1.4 ? 2 : i.inr > 1.2 ? 1 : 0;
  const sofa = i.sofa4 >= 2 ? 2 : i.sofa4 >= 1 ? 1 : 0;
  const score = platelets + inr + sofa;
  const positive = score >= 4 && platelets + inr > 2;
  return { score, points: { platelets, inr, sofa }, positive };
}

/* ------------------------------------------------------------------ */
/* 4Ts score for HIT (Lo 2006; ASH 2018)                               */
/* ------------------------------------------------------------------ */
export type Pts = 0 | 1 | 2;

export interface FourTsInput {
  thrombocytopenia: Pts;
  timing: Pts;
  thrombosis: Pts;
  otherCauses: Pts;
}

/** Points for the "Thrombocytopenia" item from counts (both ×10⁹/L). */
export function fourTsThrombocytopeniaPoints(baseline: number, nadir: number): Pts {
  if (baseline <= 0) return 0;
  const fall = ((baseline - nadir) / baseline) * 100;
  if (fall > 50 && nadir >= 20) return 2;
  if ((fall >= 30 && fall <= 50) || (nadir >= 10 && nadir <= 19)) return 1;
  return 0;
}

export type HeparinExposure = 'none' | 'within30' | '30to100';

/**
 * Points for the "Timing" item (Lo 2006). onsetDay counts from the first heparin dose (day 0).
 * The original table scores a fall "<4 days without recent exposure" as 0 and days 5–10 as 2;
 * day 4 is not covered, so it is scored 0 here as the closer band.
 */
export function fourTsTimingPoints(onsetDay: number, exposure: HeparinExposure, countsClear = true): Pts {
  if (onsetDay <= 1 && exposure === 'within30') return 2;
  if (onsetDay <= 1 && exposure === '30to100') return 1;
  if (onsetDay >= 5 && onsetDay <= 10) return countsClear ? 2 : 1;
  if (onsetDay > 10) return 1;
  return 0;
}

export function fourTsScore(i: FourTsInput) {
  const score = i.thrombocytopenia + i.timing + i.thrombosis + i.otherCauses;
  const band: Band = score >= 6 ? 'high' : score >= 4 ? 'intermediate' : 'low';
  // Cuker 2012 meta-analysis
  const meaning =
    band === 'low'
      ? 'HIT very unlikely (negative predictive value 99.8%)'
      : band === 'intermediate'
        ? 'HIT in about 14% (positive predictive value 0.14)'
        : 'HIT in about 64% (positive predictive value 0.64)';
  return { score, band, meaning };
}

/* ------------------------------------------------------------------ */
/* Unit helpers                                                        */
/* ------------------------------------------------------------------ */
export const creatinineUmolToMgDl = (umol: number) => umol / 88.4;
export const fibrinogenMgDlToGL = (mgdl: number) => mgdl / 100;
export const hemoglobinGLToGdl = (gl: number) => gl / 10;
export const bilirubinUmolToMgDl = (umol: number) => umol / 17.1;
