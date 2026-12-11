import { useState } from 'react';
import { overtDicScore, sicScore } from '@/lib/scores';
import { NumberField, ResultBox, Sources } from './shared';
import { num } from '@/lib/utils';
import { useAppStore } from '@/store';

const sofaItems = [
  { key: 'resp', label: 'Respiratory (PaO₂/FiO₂)' },
  { key: 'cv', label: 'Cardiovascular' },
  { key: 'liver', label: 'Hepatic (bilirubin)' },
  { key: 'renal', label: 'Renal (creatinine / urine output)' },
] as const;

export function DicScores() {
  const { settings } = useAppStore();
  const [hasCause, setHasCause] = useState(true);
  const [platelets, setPlatelets] = useState('');
  const [dd, setDd] = useState('');
  const [ddUln, setDdUln] = useState('');
  const [pt, setPt] = useState('');
  const [ptUln, setPtUln] = useState('');
  const [fib, setFib] = useState('');
  const [fibUnit, setFibUnit] = useState<'g/L' | 'mg/dL'>(settings.units === 'si' ? 'g/L' : 'mg/dL');
  const [inr, setInr] = useState('');
  const [sofa, setSofa] = useState<Record<string, number>>({ resp: 0, cv: 0, liver: 0, renal: 0 });

  const plt = num(platelets);
  const ddN = num(dd);
  const ddU = num(ddUln);
  const ptN = num(pt);
  const ptU = num(ptUln);
  const fibN = num(fib);
  const inrN = num(inr);

  const ratio = ddN !== null && ddU ? ddN / ddU : null;
  const prolong = ptN !== null && ptU !== null ? Math.max(0, ptN - ptU) : null;
  const fibGL = fibN === null ? null : fibUnit === 'g/L' ? fibN : fibN / 100;

  const overtReady = plt !== null && ratio !== null && prolong !== null && fibGL !== null;
  const overt = overtReady ? overtDicScore({ platelets: plt, dDimerTimesUln: ratio, ptProlongationSec: prolong, fibrinogenGL: fibGL }) : null;

  const sofaSum = Object.values(sofa).reduce((a, b) => a + b, 0);
  const sicReady = plt !== null && inrN !== null;
  const sic = sicReady ? sicScore({ platelets: plt, inr: inrN, sofa4: sofaSum }) : null;

  return (
    <div className="space-y-8">
      <label className="flex items-start gap-3 rounded-md border p-3">
        <input type="checkbox" className="mt-1 h-4 w-4" checked={hasCause} onChange={(e) => setHasCause(e.target.checked)} />
        <span className="text-sm">
          <span className="font-medium">An underlying condition that causes DIC is present</span>
          <span className="block text-xs text-muted-foreground">
            Sepsis, trauma, obstetric complication, cancer, acute promyelocytic leukemia, snakebite, heat stroke. Without one, do
            not use these scores.
          </span>
        </span>
      </label>

      <section className="space-y-4">
        <h3 className="font-semibold text-lg">Overt DIC (ISTH 2025)</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <NumberField id="dic-plt" label="Platelets" unit="×10⁹/L" value={platelets} onChange={setPlatelets} />
          <div className="space-y-1">
            <label htmlFor="dic-fib" className="text-sm font-medium">
              Fibrinogen
            </label>
            <div className="flex gap-2">
              <input
                id="dic-fib"
                type="number"
                inputMode="decimal"
                min={0}
                value={fib}
                onChange={(e) => setFib(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
              <select
                aria-label="Fibrinogen unit"
                value={fibUnit}
                onChange={(e) => setFibUnit(e.target.value as 'g/L' | 'mg/dL')}
                className="h-10 rounded-md border border-input bg-background px-2 text-sm"
              >
                <option>mg/dL</option>
                <option>g/L</option>
              </select>
            </div>
          </div>
          <NumberField id="dic-dd" label="D-dimer (patient)" value={dd} onChange={setDd} hint="Any unit, as long as it matches the upper limit." />
          <NumberField id="dic-ddu" label="D-dimer upper limit of normal for your assay" value={ddUln} onChange={setDdUln} min={0.0001} hint="Same unit as the patient value." />
          <NumberField id="dic-pt" label="PT (patient)" unit="s" value={pt} onChange={setPt} />
          <NumberField id="dic-ptu" label="PT upper limit of normal" unit="s" value={ptUln} onChange={setPtUln} />
        </div>

        {overt && hasCause ? (
          <ResultBox
            tone={overt.overt ? 'high' : overt.score >= 3 ? 'intermediate' : 'low'}
            title={overt.overt ? 'Overt DIC' : 'Not overt DIC now'}
            score={`${overt.score}/8`}
          >
            <p className="tabular-nums">
              Platelets {overt.points.platelets} · D-dimer {ratio!.toFixed(1)}× ULN = {overt.points.dDimer} · PT +
              {prolong!.toFixed(1)} s = {overt.points.pt} · fibrinogen {fibGL!.toFixed(2)} g/L = {overt.points.fibrinogen}
            </p>
            {overt.overt ? (
              <ul className="list-disc pl-5 space-y-1">
                <li>Treat the cause; that is what reverses DIC.</li>
                <li>Transfuse only for bleeding or before a procedure: platelets to &gt;50, plasma 15–30 mL/kg, fibrinogen if &lt;1.5 g/L.</li>
                <li>Not bleeding: VTE prophylaxis; prophylactic platelets only around 10–20 ×10⁹/L with high bleeding risk.</li>
                <li>Repeat the score daily. The trend matters more than one value.</li>
              </ul>
            ) : (
              <ul className="list-disc pl-5 space-y-1">
                <li>Repeat in 24 hours; a falling count or fibrinogen is a warning.</li>
                <li>In sepsis, use the SIC score below to detect the early phase that the overt score misses.</li>
              </ul>
            )}
          </ResultBox>
        ) : (
          <ResultBox tone="neutral" title={hasCause ? 'Enter all six values to score' : 'No underlying cause selected'}>
            {!hasCause && <p>DIC is always secondary. Look for another explanation of the abnormal tests (liver disease, anticoagulants, dilution, TMA).</p>}
          </ResultBox>
        )}
      </section>

      <section className="space-y-4">
        <h3 className="font-semibold text-lg">Sepsis-induced coagulopathy (early phase)</h3>
        <p className="text-sm text-muted-foreground">Uses the platelet count above.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <NumberField id="sic-inr" label="INR" value={inr} onChange={setInr} />
          <fieldset className="space-y-2 sm:col-span-2">
            <legend className="text-sm font-medium">SOFA sub-scores (0–4 each)</legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {sofaItems.map((s) => (
                <label key={s.key} className="text-xs space-y-1">
                  <span className="block text-muted-foreground">{s.label}</span>
                  <select
                    value={sofa[s.key]}
                    onChange={(e) => setSofa((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
                    className="h-10 w-full rounded-md border border-input bg-background px-2 text-sm"
                  >
                    {[0, 1, 2, 3, 4].map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        {sic && hasCause ? (
          <ResultBox tone={sic.positive ? 'high' : 'low'} title={sic.positive ? 'Sepsis-induced coagulopathy present' : 'SIC criteria not met'} score={`${sic.score}/6`}>
            <p className="tabular-nums">
              Platelets {sic.points.platelets} · INR {sic.points.inr} · SOFA total {sofaSum} = {sic.points.sofa}
            </p>
            <p>
              {sic.positive
                ? 'Early-phase DIC in sepsis (ISTH 2025 framework). Treat the infection urgently, watch for progression to overt DIC, and give VTE prophylaxis if not bleeding.'
                : 'Positive needs a total of 4 or more with platelet and INR points together above 2. Repeat as the patient changes.'}
            </p>
          </ResultBox>
        ) : (
          <ResultBox tone="neutral" title="Enter platelets and INR to score" />
        )}
      </section>

      <Sources ids={['isthDic2025', 'isthDic2025review', 'sic2019', 'taylor2001', 'wada2013']} />
    </div>
  );
}
