import { describe, expect, it } from 'vitest';
import { lessons, allQuestions } from './lessons';
import { cases } from './casesData';
import { compareRows, conditions } from './comparisonData';
import { refs } from './references';

const routes = ['/workup', '/calculators?tab=plasmic', '/calculators?tab=dic', '/calculators?tab=hit'];

describe('content integrity', () => {
  it('every lesson question has exactly one correct option and an explanation for each', () => {
    for (const q of allQuestions) {
      expect(q.options.filter((o) => o.correct), q.id).toHaveLength(1);
      for (const o of q.options) expect(o.why.length, q.id).toBeGreaterThan(10);
    }
  });
  it('question ids are unique', () => {
    const ids = allQuestions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('every case decision has exactly one correct option', () => {
    for (const c of cases)
      for (const s of c.steps)
        if (s.question) expect(s.question.options.filter((o) => o.correct), `${c.id}: ${s.label}`).toHaveLength(1);
  });
  it('cases link to existing lessons and have unique ids', () => {
    const ids = new Set(lessons.map((l) => l.id));
    for (const c of cases) expect(ids.has(c.lessonId), c.id).toBe(true);
    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
  });
  it('lesson tool links point to real routes', () => {
    for (const l of lessons) for (const t of l.tools ?? []) expect(routes, l.id).toContain(t.to);
  });
  it('comparison rows fill every column', () => {
    for (const r of compareRows) for (const c of conditions) expect(r.cells[c.id], r.feature).toBeTruthy();
  });
  it('every reference has a DOI or PMID', () => {
    for (const r of Object.values(refs)) expect(Boolean(('doi' in r && r.doi) || r.pmid), r.id).toBe(true);
  });
});
