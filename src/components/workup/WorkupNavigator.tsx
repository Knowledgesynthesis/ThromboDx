import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { NumberField } from '@/components/calculators/shared';
import { analyse, blank, presets, type Tri, type WorkupState } from '@/lib/workup';

function TriSelect({ label, value, onChange }: { label: string; value: Tri; onChange: (v: Tri) => void }) {
  return (
    <label className="text-sm space-y-1 block">
      <span className="font-medium">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as Tri)} className="h-10 w-full rounded-md border border-input bg-background px-2">
        <option value="unknown">Not known</option>
        <option value="no">No</option>
        <option value="yes">Yes</option>
      </select>
    </label>
  );
}

const levelStyle = {
  urgent: 'border-red-600/60 bg-red-50 dark:bg-red-900/20',
  likely: 'border-yellow-500/70 bg-yellow-50 dark:bg-yellow-900/20',
  consider: 'border-border bg-muted/30',
};
const levelLabel = { urgent: 'Act now', likely: 'Likely', consider: 'Consider' };

const contextItems: { key: keyof WorkupState; label: string }[] = [
  { key: 'heparin', label: 'Heparin in the last 100 days' },
  { key: 'bloodyDiarrhea', label: 'Bloody diarrhea in the last 2 weeks' },
  { key: 'sepsis', label: 'Sepsis or severe infection' },
  { key: 'pneumococcus', label: 'Invasive pneumococcal infection' },
  { key: 'pregnancy', label: 'Pregnant or postpartum' },
  { key: 'cancerTransplant', label: 'Cancer, chemotherapy or transplant' },
  { key: 'drug', label: 'New drug linked to TMA (quinine, gemcitabine, calcineurin or VEGF inhibitor)' },
  { key: 'neuro', label: 'New neurologic symptoms' },
  { key: 'otherCytopenias', label: 'Low white cells or neutrophils too' },
  { key: 'mcvHigh', label: 'MCV >100 fL' },
  { key: 'promyelocytes', label: 'Abnormal promyelocytes or blasts on smear' },
];

export function WorkupNavigator() {
  const [s, setS] = useState<WorkupState>(blank);
  const set = <K extends keyof WorkupState>(k: K, v: WorkupState[K]) => setS((p) => ({ ...p, [k]: v }));
  const { pattern, findings } = analyse(s);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium">Try a scenario</p>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <Button key={p.id} variant="outline" size="sm" onClick={() => setS({ ...blank, ...p.state })}>
              {p.label}
            </Button>
          ))}
          <Button variant="ghost" size="sm" onClick={() => setS(blank)}>
            Clear
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm space-y-1 block">
              <span className="font-medium">Patient</span>
              <select value={s.age} onChange={(e) => set('age', e.target.value as WorkupState['age'])} className="h-10 w-full rounded-md border border-input bg-background px-2">
                <option value="adult">Adult</option>
                <option value="child">Child</option>
              </select>
            </label>
            <NumberField id="wk-plt" label="Platelets" unit="×10⁹/L" value={s.platelets} onChange={(v) => set('platelets', v)} />
            <TriSelect label="Schistocytes on smear" value={s.schistocytes} onChange={(v) => set('schistocytes', v)} />
            <TriSelect label="LDH raised" value={s.ldhHigh} onChange={(v) => set('ldhHigh', v)} />
            <TriSelect label="Haptoglobin low" value={s.haptoLow} onChange={(v) => set('haptoLow', v)} />
            <label className="text-sm space-y-1 block">
              <span className="font-medium">DAT (Coombs)</span>
              <select value={s.dat} onChange={(e) => set('dat', e.target.value as WorkupState['dat'])} className="h-10 w-full rounded-md border border-input bg-background px-2">
                <option value="unknown">Not known</option>
                <option value="negative">Negative</option>
                <option value="positive">Positive</option>
              </select>
            </label>
            <TriSelect label="INR ≥1.5 or PT clearly prolonged" value={s.inrProlonged} onChange={(v) => set('inrProlonged', v)} />
            <TriSelect label="Fibrinogen <1.5 g/L (150 mg/dL)" value={s.fibrinogenLow} onChange={(v) => set('fibrinogenLow', v)} />
            <label className="text-sm space-y-1 block">
              <span className="font-medium">D-dimer</span>
              <select value={s.dDimer} onChange={(e) => set('dDimer', e.target.value as WorkupState['dDimer'])} className="h-10 w-full rounded-md border border-input bg-background px-2">
                <option value="unknown">Not known</option>
                <option value="normal">Normal</option>
                <option value="raised">Raised</option>
                <option value="very-high">Very high (&gt;7× upper limit)</option>
              </select>
            </label>
            <label className="text-sm space-y-1 block">
              <span className="font-medium">Kidney injury</span>
              <select value={s.kidney} onChange={(e) => set('kidney', e.target.value as WorkupState['kidney'])} className="h-10 w-full rounded-md border border-input bg-background px-2">
                <option value="unknown">Not known</option>
                <option value="normal">None</option>
                <option value="mild">Mild</option>
                <option value="severe">Severe (oliguria, dialysis likely)</option>
              </select>
            </label>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Context</legend>
            {contextItems.map((c) => (
              <label key={c.key} className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-1" checked={Boolean(s[c.key])} onChange={(e) => set(c.key, e.target.checked as never)} />
                <span>{c.label}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className="space-y-3 order-first lg:order-none lg:sticky lg:top-20 lg:self-start" aria-live="polite">
          <div className="rounded-lg border bg-card p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Pattern</p>
            <p className="font-medium mt-1">{pattern}</p>
          </div>
          {findings.map((f) => (
            <div key={f.title} className={cn('rounded-lg border-2 p-4 space-y-2', levelStyle[f.level])}>
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold">{f.title}</p>
                <span className="text-xs font-semibold uppercase whitespace-nowrap">{levelLabel[f.level]}</span>
              </div>
              <p className="text-xs text-muted-foreground">Because: {f.why.join('; ')}</p>
              <ul className="list-disc pl-5 text-sm space-y-0.5">
                {f.next.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              {f.link && (
                <Link to={f.link.to} className="text-sm text-primary hover:underline">
                  {f.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        The navigator applies fixed, visible rules taken from the lessons. It does not compute probabilities; it shows what to
        rule out next and why.
      </p>
    </div>
  );
}
