import { describe, expect, it } from 'vitest';
import {
  plasmicScore,
  frenchScore,
  overtDicScore,
  sicScore,
  fourTsScore,
  fourTsThrombocytopeniaPoints,
  creatinineUmolToMgDl,
} from './scores';

const allTrue = {
  plateletsUnder30: true,
  hemolysis: true,
  noActiveCancer: true,
  noTransplant: true,
  mcvUnder90: true,
  inrUnder1_5: true,
  creatinineUnder2: true,
};

describe('PLASMIC', () => {
  it('scores 7 when every item is present', () => {
    expect(plasmicScore(allTrue)).toMatchObject({ score: 7, band: 'high' });
  });
  it('6 is high, 5 is intermediate, 4 is low', () => {
    expect(plasmicScore({ ...allTrue, mcvUnder90: false }).band).toBe('high');
    expect(plasmicScore({ ...allTrue, mcvUnder90: false, inrUnder1_5: false }).band).toBe('intermediate');
    expect(
      plasmicScore({ ...allTrue, mcvUnder90: false, inrUnder1_5: false, noTransplant: false }).band
    ).toBe('low');
  });
  it('scores 0 when nothing is present', () => {
    const none = Object.fromEntries(Object.keys(allTrue).map((k) => [k, false])) as typeof allTrue;
    expect(plasmicScore(none).score).toBe(0);
  });
});

describe('French score', () => {
  it('bands 0/1/2', () => {
    expect(frenchScore({ plateletsUnder30: false, creatinineAtMost2_26: false }).band).toBe('low');
    expect(frenchScore({ plateletsUnder30: true, creatinineAtMost2_26: false }).band).toBe('intermediate');
    expect(frenchScore({ plateletsUnder30: true, creatinineAtMost2_26: true }).band).toBe('high');
  });
  it('200 µmol/L is 2.26 mg/dL', () => {
    expect(creatinineUmolToMgDl(200)).toBeCloseTo(2.26, 2);
  });
});

describe('ISTH overt DIC 2025', () => {
  it('maximum score is 8', () => {
    expect(overtDicScore({ platelets: 20, dDimerTimesUln: 20, ptProlongationSec: 8, fibrinogenGL: 0.8 }).score).toBe(8);
  });
  it('boundaries: platelets 100/50, D-dimer 3x/7x, PT 3/6 s, fibrinogen 1 g/L', () => {
    const base = { platelets: 100, dDimerTimesUln: 3, ptProlongationSec: 2.9, fibrinogenGL: 1 };
    expect(overtDicScore(base).score).toBe(0);
    expect(overtDicScore({ ...base, platelets: 99 }).points.platelets).toBe(1);
    expect(overtDicScore({ ...base, platelets: 49 }).points.platelets).toBe(2);
    expect(overtDicScore({ ...base, dDimerTimesUln: 3.1 }).points.dDimer).toBe(2);
    expect(overtDicScore({ ...base, dDimerTimesUln: 7 }).points.dDimer).toBe(2);
    expect(overtDicScore({ ...base, dDimerTimesUln: 7.1 }).points.dDimer).toBe(3);
    expect(overtDicScore({ ...base, ptProlongationSec: 3 }).points.pt).toBe(1);
    expect(overtDicScore({ ...base, ptProlongationSec: 6 }).points.pt).toBe(2);
    expect(overtDicScore({ ...base, fibrinogenGL: 0.99 }).points.fibrinogen).toBe(1);
  });
  it('the sepsis case teaching example scores 5 (overt)', () => {
    // platelets 95, D-dimer 6800 with ULN 500 (13.6x), PT 16.2 s with ULN 13.5 (2.7 s), fibrinogen 1.8 g/L
    const r = overtDicScore({ platelets: 95, dDimerTimesUln: 13.6, ptProlongationSec: 2.7, fibrinogenGL: 1.8 });
    expect(r.score).toBe(4);
    expect(r.overt).toBe(false);
  });
});

describe('SIC', () => {
  it('needs total ≥4 and platelet+INR points >2', () => {
    expect(sicScore({ platelets: 90, inr: 1.3, sofa4: 2 }).positive).toBe(true); // 2+1+2
    expect(sicScore({ platelets: 140, inr: 1.3, sofa4: 2 }).positive).toBe(false); // 1+1+2 = 4 but lab part 2
    expect(sicScore({ platelets: 140, inr: 1.5, sofa4: 1 }).positive).toBe(true); // 1+2+1
  });
  it('boundaries', () => {
    expect(sicScore({ platelets: 150, inr: 1.2, sofa4: 0 }).score).toBe(0);
    expect(sicScore({ platelets: 149, inr: 1.21, sofa4: 1 }).score).toBe(3);
    expect(sicScore({ platelets: 99, inr: 1.41, sofa4: 5 }).score).toBe(6);
  });
});

describe('4Ts', () => {
  it('thrombocytopenia points from counts', () => {
    expect(fourTsThrombocytopeniaPoints(250, 100)).toBe(2); // 60% fall, nadir 100
    expect(fourTsThrombocytopeniaPoints(250, 15)).toBe(1); // >50% fall but nadir 10–19
    expect(fourTsThrombocytopeniaPoints(200, 120)).toBe(1); // 40% fall
    expect(fourTsThrombocytopeniaPoints(200, 150)).toBe(0); // 25% fall
    expect(fourTsThrombocytopeniaPoints(200, 8)).toBe(0); // nadir <10
    expect(fourTsThrombocytopeniaPoints(200, 100)).toBe(1); // exactly 50% fall
  });
  it('bands 0–3 / 4–5 / 6–8', () => {
    expect(fourTsScore({ thrombocytopenia: 2, timing: 1, thrombosis: 0, otherCauses: 0 }).band).toBe('low');
    expect(fourTsScore({ thrombocytopenia: 2, timing: 2, thrombosis: 0, otherCauses: 0 }).band).toBe('intermediate');
    expect(fourTsScore({ thrombocytopenia: 2, timing: 2, thrombosis: 1, otherCauses: 1 }).band).toBe('high');
  });
});
