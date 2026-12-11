// Pure helpers for the interactive visuals. Covered by src/lib/visuals.test.ts.

/* ------------------------------------------------------------------ */
/* Seeded random numbers, so every learner sees the same film           */
/* ------------------------------------------------------------------ */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Blood film                                                           */
/* ------------------------------------------------------------------ */
export type CellKind =
  | 'rbc'
  | 'schisto'
  | 'sphero'
  | 'poly'
  | 'plt'
  | 'giant'
  | 'clump'
  | 'blast'
  | 'neut'
  | 'lymph';

export interface Cell {
  id: number;
  kind: CellKind;
  x: number;
  y: number;
  r: number;
  rot: number;
  variant: number;
}

/** Approximate radius used for spacing. */
export const cellRadius: Record<CellKind, number> = {
  rbc: 11,
  schisto: 8,
  sphero: 8.5,
  poly: 12.5,
  plt: 2.6,
  giant: 8,
  clump: 15,
  blast: 21,
  neut: 17,
  lymph: 12,
};

export const FILM_W = 420;
export const FILM_H = 280;

/** Lays cells out without overlap. Big cells are placed first. */
export function layoutFilm(counts: Partial<Record<CellKind, number>>, seed: number): Cell[] {
  const rand = mulberry32(seed);
  const order: CellKind[] = ['blast', 'neut', 'clump', 'lymph', 'poly', 'rbc', 'sphero', 'schisto', 'giant', 'plt'];
  const placed: Cell[] = [];
  let id = 0;
  for (const kind of order) {
    const n = counts[kind] ?? 0;
    const r = cellRadius[kind];
    for (let k = 0; k < n; k++) {
      for (let attempt = 0; attempt < 400; attempt++) {
        const x = r + 2 + rand() * (FILM_W - 2 * r - 4);
        const y = r + 2 + rand() * (FILM_H - 2 * r - 4);
        const gap = kind === 'plt' ? 1 : 2;
        if (placed.every((c) => Math.hypot(c.x - x, c.y - y) >= c.r + r + gap)) {
          placed.push({ id: id++, kind, x, y, r, rot: Math.floor(rand() * 360), variant: Math.floor(rand() * 3) });
          break;
        }
      }
    }
  }
  return placed;
}

export const redCellKinds: CellKind[] = ['rbc', 'schisto', 'sphero', 'poly'];

export function countKind(cells: Cell[], kinds: CellKind[]) {
  return cells.filter((c) => kinds.includes(c.kind)).length;
}

export type Population = 'adult' | 'termNeonate' | 'preterm';

/** ICSH 2021: ≤1% in adults and full-term neonates; >1% suspicious for TMA; preterm normal up to 5%. */
export function schistocyteReading(percent: number, population: Population) {
  const limit = population === 'preterm' ? 5 : 1;
  const suspicious = percent > limit;
  return {
    limit,
    suspicious,
    text: suspicious
      ? `Above ${limit}%: suspicious for thrombotic microangiopathy (ICSH 2021).`
      : `${limit}% or less: within the ICSH 2021 reference range.`,
  };
}

export function percent(part: number, whole: number) {
  return whole > 0 ? (part / whole) * 100 : 0;
}

/* ------------------------------------------------------------------ */
/* Platelet course around heparin                                       */
/* ------------------------------------------------------------------ */
export interface CurveInput {
  baseline: number; // count before heparin, ×10⁹/L
  onsetDay: number; // first day of the new fall (day 0 = first heparin dose)
  nadir: number;
  bypass: boolean; // cardiac surgery with bypass on day 0
}

export const CURVE_DAYS = Array.from({ length: 16 }, (_, i) => i - 1); // day -1 … 14

/** Daily counts. After bypass the count dips on days 1–3 and recovers by day 5. */
export function plateletCurve(i: CurveInput): number[] {
  const surgical = (d: number) => {
    if (!i.bypass || d < 1) return i.baseline;
    const factor = [1, 0.55, 0.5, 0.65, 0.85][d] ?? 1;
    return i.baseline * factor;
  };
  return CURVE_DAYS.map((d) => {
    if (d < i.onsetDay) return Math.round(surgical(d));
    const before = surgical(i.onsetDay - 1);
    const start = Math.max(before, i.nadir);
    if (d === i.onsetDay) return Math.round(start - (start - i.nadir) * 0.6);
    return Math.round(Math.min(start, i.nadir));
  });
}

/** The 4Ts uses the highest count before the fall. */
export function fallFromCurve(curve: number[], onsetDay: number) {
  const before = curve.filter((_, k) => CURVE_DAYS[k] < onsetDay);
  const highest = Math.max(...before);
  const nadir = Math.min(...curve.filter((_, k) => CURVE_DAYS[k] >= onsetDay));
  const fallPercent = highest > 0 ? Math.round(((highest - nadir) / highest) * 100) : 0;
  return { highest, nadir, fallPercent };
}

/** True when the count fell, recovered, then fell again (a biphasic course). */
export function isBiphasic(curve: number[]) {
  let phase: 'flat' | 'fell' | 'recovered' = 'flat';
  for (let k = 1; k < curve.length; k++) {
    const prev = curve[k - 1];
    const cur = curve[k];
    if (phase === 'flat' && cur < prev * 0.9) phase = 'fell';
    else if (phase === 'fell' && cur > prev * 1.1) phase = 'recovered';
    else if (phase === 'recovered' && cur < prev * 0.9) return true;
  }
  return false;
}
