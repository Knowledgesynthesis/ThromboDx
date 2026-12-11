# ThromboLens

Evidence-based lessons, cases and bedside tools for the main causes of low platelets: TTP, HUS (STEC and complement-mediated), DIC, ITP and HIT, plus pregnancy and newborn issues.

Live site: https://thrombo-lens.vercel.app

## What is in it

| Section | What it does |
| --- | --- |
| Lessons (`/learn`) | 8 short modules with tables, pitfalls, 26 explained questions and interactive visuals placed in the sections they explain |
| Visual lab (`/visual`) | Diagnostic map, mechanism explorer (TTP, STEC-HUS, complement HUS, DIC, ITP, HIT), smear lab with schistocyte counting, lab fingerprints game, platelet timeline with live 4Ts, DIC over time with live ISTH and SIC scores |
| Cases (`/cases`) | 8 step-by-step cases with feedback on every option and a debrief |
| Mastery exam (`/quiz`) | All lesson questions, shuffled, scored by module, retry missed |
| Workup navigator (`/workup`) | Rule-based pattern recognition from a low count to the next test |
| Calculators (`/calculators`) | PLASMIC + French score, ISTH 2025 overt DIC + SIC, 4Ts |
| Comparison table (`/compare`) | Six conditions side by side, columns can be toggled |
| Sources (`/references`) | Every guideline and trial used, with DOI links |

## Evidence base

Content was checked in December 2026 against: ISTH TTP guidelines (2020) and the 2025 focused update, KDIGO 2017 and the international pediatric aHUS consensus, the ECULISHU trial (2023), ISTH DIC 2025 definition and criteria, SIC (2019), Surviving Sepsis Campaign 2021, ASH ITP 2026 (adults) and 2019 (children), the international ITP consensus 2019, ASH HIT 2018, PlaNeT-2, and the ICSH 2021 schistocyte recommendations. All citations are in `src/data/references.ts` with DOI and PMID.

When a guideline changes, update `src/data/references.ts` (and `REVIEW_DATE`), then the lesson in `src/data/lessons.ts`, the affected cases in `src/data/casesData.ts`, and any score in `src/lib/scores.ts`.

## Development

```bash
npm install
npm run dev       # local server
npm test          # score math, workup rules and content integrity (Vitest)
npm run lint
npm run build     # type check + production build
```

Stack: React 18, TypeScript, Vite, Tailwind, Zustand, React Router, vite-plugin-pwa. Deployed on Vercel; `vercel.json` rewrites all paths to `index.html` so deep links work.

## Code map

- `src/data/` lessons, cases, comparison table, references (all content)
- `src/lib/scores.ts` pure score functions (tested)
- `src/lib/workup.ts` navigator rules (tested)
- `src/lib/visuals.ts` blood-film layout, schistocyte reading, platelet curves (tested)
- `src/data/fingerprints.ts`, `src/data/diagnosticMap.ts` data behind the visuals (tested for integrity)
- `src/components/visuals/` the interactive visuals
- `src/components/calculators/`, `src/components/workup/`, `src/components/learn/` UI
- `src/pages/` routes

Made by Bashar Hasan, MD.
