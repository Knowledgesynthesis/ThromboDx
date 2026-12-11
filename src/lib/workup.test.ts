import { describe, expect, it } from 'vitest';
import { analyse, blank, presets } from './workup';

const run = (id: string) => {
  const p = presets.find((x) => x.id === id)!;
  return analyse({ ...blank, ...p.state });
};
const titles = (id: string) => run(id).findings.map((f) => f.title);

describe('workup navigator presets', () => {
  it('immune TTP preset puts TTP first as urgent', () => {
    const r = run('ittp');
    expect(r.findings[0].title).toMatch(/TTP/);
    expect(r.findings[0].level).toBe('urgent');
  });
  it('STEC preset flags STEC-HUS and still asks to exclude TTP', () => {
    expect(titles('stec')).toEqual(expect.arrayContaining(['STEC-HUS', 'TTP must be excluded']));
    expect(titles('stec')).not.toContain('Complement-mediated (atypical) HUS');
  });
  it('sepsis preset gives DIC, not TMA', () => {
    const t = titles('dic');
    expect(t).toContain('DIC');
    expect(t).not.toContain('TTP must be excluded');
  });
  it('well child preset gives isolated thrombocytopenia with observation advice', () => {
    const r = run('itp');
    expect(r.findings[0].title).toBe('Isolated thrombocytopenia');
    expect(r.findings[0].next.join(' ')).toMatch(/observation/i);
  });
  it('heparin preset sends you to the 4Ts', () => {
    expect(run('hit').findings[0].title).toMatch(/4Ts/);
  });
  it('postpartum preset raises complement HUS and HELLP, and PLASMIC is flagged as not validated', () => {
    const r = run('ahus');
    expect(titles('ahus')).toEqual(expect.arrayContaining(['Complement-mediated (atypical) HUS', 'Preeclampsia / HELLP']));
    const ttp = r.findings.find((f) => f.title === 'TTP must be excluded')!;
    expect(ttp.next.join(' ')).toMatch(/not validated/);
  });
  it('normal count produces no findings', () => {
    expect(analyse({ ...blank, platelets: '220' }).findings).toHaveLength(0);
  });
  it('positive DAT is not called a TMA', () => {
    const r = analyse({ ...blank, platelets: '40', schistocytes: 'yes', ldhHigh: 'yes', haptoLow: 'yes', dat: 'positive' });
    expect(r.findings.map((f) => f.title)).not.toContain('TTP must be excluded');
    expect(r.findings[0].title).toMatch(/Evans/);
  });
});
