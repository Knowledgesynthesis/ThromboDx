import { describe, expect, it } from 'vitest';
import { lessons, allQuestions } from './lessons';
import { cases } from './casesData';
import { compareRows, conditions } from './comparisonData';
import { refs } from './references';
import { fingerprints, fingerprintTests } from './fingerprints';
import { mapNodes, MAP_ROOT } from './diagnosticMap';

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
  it('every lab fingerprint fills every test and links to a lesson', () => {
    const ids = new Set(lessons.map((l) => `/learn/${l.id}`));
    for (const f of fingerprints) {
      for (const t of fingerprintTests) expect(f.pattern[t], `${f.id} ${t}`).toBeTruthy();
      expect(ids.has(f.lesson), f.id).toBe(true);
    }
  });
  it('the diagnostic map is a tree: every branch leads somewhere, every node is reachable once', () => {
    const lessonIds = new Set(lessons.map((l) => `/learn/${l.id}`));
    const seen = new Map<string, number>();
    for (const n of Object.values(mapNodes)) {
      expect(Boolean(n.question) !== Boolean(n.result), n.id).toBe(true);
      for (const o of n.options ?? []) {
        expect(mapNodes[o.to], `${n.id} -> ${o.to}`).toBeTruthy();
        seen.set(o.to, (seen.get(o.to) ?? 0) + 1);
      }
      if (n.result?.lesson) expect(lessonIds.has(n.result.lesson), n.id).toBe(true);
      if (n.result?.tool) expect(routes, n.id).toContain(n.result.tool.to);
    }
    for (const id of Object.keys(mapNodes)) expect(id === MAP_ROOT ? 0 : 1, id).toBe(seen.get(id) ?? 0);
  });
  it('lessons with visuals point to known visual kinds', () => {
    const kinds = ['mechanism', 'smear', 'fingerprints', 'plateletTimeline', 'dicTimeline', 'diagnosticMap'];
    let count = 0;
    for (const l of lessons)
      for (const s of l.sections)
        if (s.visual) {
          count++;
          expect(kinds, l.id).toContain(s.visual.kind);
        }
    expect(count).toBeGreaterThanOrEqual(8);
  });
});
