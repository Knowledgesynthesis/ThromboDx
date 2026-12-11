import { describe, expect, it } from 'vitest';
import {
  layoutFilm,
  countKind,
  schistocyteReading,
  percent,
  plateletCurve,
  fallFromCurve,
  isBiphasic,
  CURVE_DAYS,
} from './visuals';
import { fourTsTimingPoints, fourTsThrombocytopeniaPoints } from './scores';

describe('blood film layout', () => {
  it('is deterministic and places every requested cell without overlap', () => {
    const a = layoutFilm({ rbc: 90, schisto: 6, plt: 2 }, 7);
    const b = layoutFilm({ rbc: 90, schisto: 6, plt: 2 }, 7);
    expect(a).toEqual(b);
    expect(countKind(a, ['rbc'])).toBe(90);
    expect(countKind(a, ['schisto'])).toBe(6);
    for (const c of a)
      for (const d of a) if (c.id !== d.id) expect(Math.hypot(c.x - d.x, c.y - d.y)).toBeGreaterThanOrEqual(c.r + d.r);
  });
});

describe('schistocyte reading (ICSH 2021)', () => {
  it('uses 1% for adults and term neonates and 5% for preterm infants', () => {
    expect(schistocyteReading(1, 'adult').suspicious).toBe(false);
    expect(schistocyteReading(1.2, 'adult').suspicious).toBe(true);
    expect(schistocyteReading(1.2, 'termNeonate').suspicious).toBe(true);
    expect(schistocyteReading(4, 'preterm').suspicious).toBe(false);
    expect(schistocyteReading(5.5, 'preterm').suspicious).toBe(true);
  });
  it('computes a percentage safely', () => {
    expect(percent(3, 200)).toBe(1.5);
    expect(percent(3, 0)).toBe(0);
  });
});

describe('4Ts timing (Lo 2006)', () => {
  it('scores the classic window and rapid onset', () => {
    expect(fourTsTimingPoints(7, 'none')).toBe(2);
    expect(fourTsTimingPoints(7, 'none', false)).toBe(1);
    expect(fourTsTimingPoints(1, 'within30')).toBe(2);
    expect(fourTsTimingPoints(1, '30to100')).toBe(1);
    expect(fourTsTimingPoints(12, 'none')).toBe(1);
    expect(fourTsTimingPoints(2, 'none')).toBe(0);
    expect(fourTsTimingPoints(4, 'none')).toBe(0);
  });
});

describe('platelet curve', () => {
  it('gives a typical HIT course 2 points for the fall', () => {
    const c = plateletCurve({ baseline: 250, onsetDay: 6, nadir: 90, bypass: false });
    expect(c).toHaveLength(CURVE_DAYS.length);
    const f = fallFromCurve(c, 6);
    expect(f.highest).toBe(250);
    expect(f.nadir).toBe(90);
    expect(fourTsThrombocytopeniaPoints(f.highest, f.nadir)).toBe(2);
    expect(isBiphasic(c)).toBe(false);
  });
  it('shows a biphasic course after bypass when the fall starts after recovery', () => {
    expect(isBiphasic(plateletCurve({ baseline: 220, onsetDay: 7, nadir: 70, bypass: true }))).toBe(true);
    expect(isBiphasic(plateletCurve({ baseline: 220, onsetDay: 2, nadir: 70, bypass: true }))).toBe(false);
  });
});
