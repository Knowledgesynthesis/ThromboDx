import { useState } from 'react';
import { plasmicScore, frenchScore, type PlasmicInput } from '@/lib/scores';
import { CheckItem, ResultBox, Sources } from './shared';
import { Button } from '@/components/ui/Button';

const plasmicItems: { key: keyof PlasmicInput; label: string; hint?: string }[] = [
  { key: 'plateletsUnder30', label: 'Platelets <30 ×10⁹/L' },
  {
    key: 'hemolysis',
    label: 'Hemolysis',
    hint: 'Reticulocytes >2.5%, or undetectable haptoglobin, or indirect bilirubin >2 mg/dL (34 µmol/L)',
  },
  { key: 'noActiveCancer', label: 'No active cancer', hint: 'No cancer treated within the past year' },
  { key: 'noTransplant', label: 'No solid-organ or stem-cell transplant' },
  { key: 'mcvUnder90', label: 'MCV <90 fL' },
  { key: 'inrUnder1_5', label: 'INR <1.5' },
  { key: 'creatinineUnder2', label: 'Creatinine <2.0 mg/dL (177 µmol/L)' },
];

const emptyPlasmic: PlasmicInput = {
  plateletsUnder30: false,
  hemolysis: false,
  noActiveCancer: false,
  noTransplant: false,
  mcvUnder90: false,
  inrUnder1_5: false,
  creatinineUnder2: false,
};

const actions = {
  high: [
    'Send ADAMTS13 activity and inhibitor (or anti-ADAMTS13 IgG) now, before any plasma.',
    'Start plasma exchange and corticosteroids today. If exchange is delayed, give plasma infusion as a bridge.',
    'ISTH 2020 suggests adding caplacizumab and rituximab in a first episode or relapse.',
    'No platelet transfusion unless bleeding is life-threatening.',
  ],
  intermediate: [
    'Send ADAMTS13 now. Whether to start plasma exchange before the result depends on how ill the patient is and how fast the result will come back.',
    'Work up the alternatives in parallel: stool Shiga toxin, drugs, blood pressure, pregnancy, infection, cancer, transplant, B12.',
  ],
  low: [
    'TTP is unlikely. Look for another cause of the TMA.',
    'If no other explanation fits, still send ADAMTS13: a low score lowers, but does not remove, the chance of TTP.',
  ],
};

export function TtpPretest() {
  const [p, setP] = useState<PlasmicInput>(emptyPlasmic);
  const [frenchCreat, setFrenchCreat] = useState(false);
  const [ana, setAna] = useState(false);

  const plasmic = plasmicScore(p);
  const french = frenchScore({ plateletsUnder30: p.plateletsUnder30, creatinineAtMost2_26: frenchCreat });
  // ISTH 2020: high pretest probability = PLASMIC 6–7 or French 2
  const band =
    plasmic.band === 'high' || french.band === 'high'
      ? 'high'
      : plasmic.band === 'intermediate' || french.band === 'intermediate'
        ? 'intermediate'
        : 'low';

  const reset = () => {
    setP(emptyPlasmic);
    setFrenchCreat(false);
    setAna(false);
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        For <strong>adults</strong> with thrombocytopenia and microangiopathic hemolysis. Both scores estimate the chance of
        severe ADAMTS13 deficiency (≤10%); neither replaces the ADAMTS13 test. Neither is validated in children or in
        pregnancy.
      </p>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="space-y-3">
          <h3 className="font-semibold">PLASMIC score</h3>
          {plasmicItems.map((item) => (
            <CheckItem
              key={item.key}
              label={item.label}
              hint={item.hint}
              checked={p[item.key]}
              onChange={(v) => setP((prev) => ({ ...prev, [item.key]: v }))}
            />
          ))}
        </section>

        <section className="space-y-3">
          <h3 className="font-semibold">French score</h3>
          <p className="text-xs text-muted-foreground">Platelets are shared with PLASMIC. Note the different creatinine cut-off.</p>
          <CheckItem
            label="Platelets <30 ×10⁹/L"
            checked={p.plateletsUnder30}
            onChange={(v) => setP((prev) => ({ ...prev, plateletsUnder30: v }))}
          />
          <CheckItem
            label="Creatinine ≤2.26 mg/dL (200 µmol/L)"
            checked={frenchCreat}
            onChange={setFrenchCreat}
          />
          <label className="flex items-start gap-3 rounded-md border border-dashed p-3 cursor-pointer">
            <input type="checkbox" className="mt-1 h-4 w-4" checked={ana} onChange={(e) => setAna(e.target.checked)} />
            <span className="text-sm">
              <span className="font-medium">Positive antinuclear antibodies</span>
              <span className="block text-xs text-muted-foreground">
                Supports immune TTP in the original French cohort; not counted in the score.
              </span>
            </span>
          </label>

          <div className="space-y-3 pt-2">
            <ResultBox tone={plasmic.band} title={`PLASMIC: ${plasmic.band}`} score={`${plasmic.score}/7`}>
              <p>{plasmic.risk}</p>
            </ResultBox>
            <ResultBox tone={french.band} title={`French score: ${french.band}`} score={`${french.score}/2`}>
              {ana && <p>Positive ANA adds support for immune TTP.</p>}
            </ResultBox>
          </div>
        </section>
      </div>

      <ResultBox tone={band} title={`What to do: ${band} pretest probability`}>
        <ul className="list-disc pl-5 space-y-1">
          {actions[band].map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </ResultBox>

      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={reset}>
          Clear
        </Button>
      </div>

      <Sources ids={['plasmic2017', 'french2010', 'isthTtpDx2020', 'isthTtpTx2020']} />
    </div>
  );
}
