import { useState } from 'react';
import { fourTsScore, fourTsThrombocytopeniaPoints, type FourTsInput, type Pts } from '@/lib/scores';
import { NumberField, ResultBox, Sources } from './shared';
import { num } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const items: { key: keyof FourTsInput; title: string; options: Record<Pts, string> }[] = [
  {
    key: 'thrombocytopenia',
    title: 'Thrombocytopenia',
    options: {
      2: 'Fall >50% and nadir ≥20 ×10⁹/L',
      1: 'Fall 30–50%, or nadir 10–19 ×10⁹/L',
      0: 'Fall <30%, or nadir <10 ×10⁹/L',
    },
  },
  {
    key: 'timing',
    title: 'Timing of the fall',
    options: {
      2: 'Clear onset on days 5–10, or fall within 1 day with heparin exposure in the past 30 days',
      1: 'Consistent with days 5–10 but unclear (missing counts), onset after day 10, or fall within 1 day with heparin exposure 30–100 days ago',
      0: 'Fall before day 4 without recent heparin exposure',
    },
  },
  {
    key: 'thrombosis',
    title: 'Thrombosis or other sequelae',
    options: {
      2: 'New proven thrombosis, skin necrosis at injection sites, or acute systemic reaction after an IV heparin bolus',
      1: 'Progressive or recurrent thrombosis, red (non-necrotic) skin lesions, or suspected thrombosis not yet proven',
      0: 'None',
    },
  },
  {
    key: 'otherCauses',
    title: 'Other causes of thrombocytopenia',
    options: {
      2: 'None apparent',
      1: 'Possible',
      0: 'Definite',
    },
  },
];

const actions = {
  low: [
    'Do not send HIT antibody tests and do not stop heparin for HIT (ASH 2018).',
    'Look for the real cause: sepsis, DIC, drugs, dilution, a device.',
    'Re-score if the picture changes.',
  ],
  intermediate: [
    'Stop all heparin, including flushes and low-molecular-weight heparin.',
    'Start a non-heparin anticoagulant at treatment dose: argatroban, bivalirudin, fondaparinux, danaparoid, or a DOAC in a stable patient.',
    'Send a PF4–heparin immunoassay; if positive, confirm with a functional assay.',
    'If the immunoassay is negative, HIT is excluded and heparin can be restarted.',
  ],
  high: [
    'Stop all heparin, including flushes and low-molecular-weight heparin.',
    'Start a non-heparin anticoagulant at treatment dose: argatroban, bivalirudin, fondaparinux, danaparoid, or a DOAC in a stable patient.',
    'Send a PF4–heparin immunoassay, then a functional assay if positive.',
    'Bilateral leg ultrasound for silent DVT. No warfarin until platelets ≥150 ×10⁹/L; reverse it with vitamin K if already started.',
  ],
};

type State = Partial<Record<keyof FourTsInput, Pts>>;

export function FourTs() {
  const [s, setS] = useState<State>({});
  const [baseline, setBaseline] = useState('');
  const [nadir, setNadir] = useState('');

  const b = num(baseline);
  const n = num(nadir);
  const autoPts = b !== null && n !== null && b > 0 ? fourTsThrombocytopeniaPoints(b, n) : null;
  const fall = b !== null && n !== null && b > 0 ? Math.round(((b - n) / b) * 100) : null;

  const complete = items.every((i) => s[i.key] !== undefined);
  const result = complete ? fourTsScore(s as FourTsInput) : null;

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Use for any patient on heparin (or exposed in the last 100 days) whose platelet count falls. Score before testing:
        ASH 2018 recommends the 4Ts over clinical gestalt.
      </p>

      <div className="rounded-md border p-4 space-y-3">
        <p className="text-sm font-medium">Optional: let the counts pick the first item</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <NumberField id="hit-base" label="Highest count after heparin started" unit="×10⁹/L" value={baseline} onChange={setBaseline} />
          <NumberField id="hit-nadir" label="Lowest count" unit="×10⁹/L" value={nadir} onChange={setNadir} />
        </div>
        {autoPts !== null && (
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span>
              Fall {fall}%, nadir {n}: <strong>{autoPts} points</strong>
            </span>
            <Button size="sm" variant="outline" onClick={() => setS((p) => ({ ...p, thrombocytopenia: autoPts }))}>
              Use this
            </Button>
          </div>
        )}
      </div>

      {items.map((item) => (
        <fieldset key={item.key} className="space-y-2">
          <legend className="font-semibold">{item.title}</legend>
          {([2, 1, 0] as Pts[]).map((pts) => (
            <label
              key={pts}
              className={cn(
                'flex items-start gap-3 rounded-md border p-3 cursor-pointer text-sm transition-colors',
                s[item.key] === pts ? 'border-primary bg-primary/5' : 'hover:bg-accent'
              )}
            >
              <input
                type="radio"
                name={item.key}
                className="mt-1"
                checked={s[item.key] === pts}
                onChange={() => setS((p) => ({ ...p, [item.key]: pts }))}
              />
              <span className="flex-1">{item.options[pts]}</span>
              <span className="font-semibold tabular-nums text-muted-foreground">{pts}</span>
            </label>
          ))}
        </fieldset>
      ))}

      {result ? (
        <ResultBox tone={result.band} title={`4Ts: ${result.band} probability`} score={`${result.score}/8`}>
          <p>{result.meaning}.</p>
          <ul className="list-disc pl-5 space-y-1">
            {actions[result.band].map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </ResultBox>
      ) : (
        <ResultBox tone="neutral" title="Answer all four items to score" />
      )}

      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setS({});
            setBaseline('');
            setNadir('');
          }}
        >
          Clear
        </Button>
      </div>

      <Sources ids={['ashHit2018', 'lo2006', 'cuker2012']} />
    </div>
  );
}
