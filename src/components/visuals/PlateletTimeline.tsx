import { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  fourTsScore,
  fourTsThrombocytopeniaPoints,
  fourTsTimingPoints,
  type HeparinExposure,
  type Pts,
} from '@/lib/scores';
import { CURVE_DAYS, fallFromCurve, isBiphasic, plateletCurve } from '@/lib/visuals';
import { Pills, VisualFrame } from './parts';

interface Params {
  baseline: number;
  onsetDay: number;
  nadir: number;
  exposure: HeparinExposure;
  bypass: boolean;
  countsClear: boolean;
  thrombosis: Pts;
  otherCauses: Pts;
}

const presets: { id: string; label: string; p: Params; note: string }[] = [
  {
    id: 'typical',
    label: 'Typical HIT',
    p: { baseline: 260, onsetDay: 7, nadir: 80, exposure: 'none', bypass: false, countsClear: true, thrombosis: 2, otherCauses: 2 },
    note: 'A fall of more than half starting on day 7 of heparin, with a new DVT: the classic picture.',
  },
  {
    id: 'rapid',
    label: 'Rapid onset',
    p: { baseline: 240, onsetDay: 1, nadir: 95, exposure: 'within30', bypass: false, countsClear: true, thrombosis: 0, otherCauses: 2 },
    note: 'Heparin two weeks ago, restarted today: antibodies are already there, so the count falls within a day.',
  },
  {
    id: 'early',
    label: 'Early fall, not HIT',
    p: { baseline: 230, onsetDay: 2, nadir: 110, exposure: 'none', bypass: false, countsClear: true, thrombosis: 0, otherCauses: 1 },
    note: 'A fall on day 2 with no recent heparin is too early for HIT antibodies. Look for sepsis, dilution or drugs.',
  },
  {
    id: 'biphasic',
    label: 'After bypass: biphasic',
    p: { baseline: 230, onsetDay: 7, nadir: 70, exposure: 'none', bypass: true, countsClear: true, thrombosis: 0, otherCauses: 2 },
    note: 'The expected post-bypass dip recovers, then a new fall starts on day 7. That second fall is the HIT warning sign.',
  },
  {
    id: 'persistent',
    label: 'After bypass: no recovery',
    p: { baseline: 230, onsetDay: 2, nadir: 80, exposure: 'none', bypass: true, countsClear: true, thrombosis: 0, otherCauses: 1 },
    note: 'A count that falls after surgery and never recovers fits HIT less well than a biphasic course. Look hard for another cause.',
  },
];

const X0 = 44;
const X1 = 466;
const Y0 = 206;
const Y1 = 26;
const YMAX = 450;
const xOf = (d: number) => X0 + ((d - CURVE_DAYS[0]) / (CURVE_DAYS[CURVE_DAYS.length - 1] - CURVE_DAYS[0])) * (X1 - X0);
const yOf = (v: number) => Y0 - (Math.min(v, YMAX) / YMAX) * (Y0 - Y1);

function timingReason(p: Params, pts: Pts) {
  if (p.onsetDay <= 1 && p.exposure === 'within30') return 'Fall within 1 day, heparin in the past 30 days';
  if (p.onsetDay <= 1 && p.exposure === '30to100') return 'Fall within 1 day, heparin 30–100 days ago';
  if (p.onsetDay >= 5 && p.onsetDay <= 10) return pts === 2 ? 'Clear onset on days 5–10' : 'Days 5–10, but counts are missing';
  if (p.onsetDay > 10) return 'Onset after day 10';
  return 'Fall before day 5 without recent heparin';
}

function Range({ id, label, value, min, max, step, onChange, suffix }: {
  id: string; label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; suffix?: string;
}) {
  return (
    <label htmlFor={id} className="block space-y-1">
      <span className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-muted-foreground">
          {value}
          {suffix}
        </span>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[hsl(var(--primary))]"
      />
    </label>
  );
}

export function PlateletTimeline() {
  const [preset, setPreset] = useState('typical');
  const [p, setP] = useState<Params>(presets[0].p);
  const set = (patch: Partial<Params>) => {
    setPreset('custom');
    setP((cur) => ({ ...cur, ...patch }));
  };

  const curve = plateletCurve(p);
  const fall = fallFromCurve(curve, p.onsetDay);
  const tPts = fourTsThrombocytopeniaPoints(fall.highest, fall.nadir);
  const timPts = fourTsTimingPoints(p.onsetDay, p.exposure, p.countsClear);
  const result = fourTsScore({ thrombocytopenia: tPts, timing: timPts, thrombosis: p.thrombosis, otherCauses: p.otherCauses });
  const biphasic = p.bypass && isBiphasic(curve);
  const half = fall.highest / 2;
  const path = curve.map((v, k) => `${k ? 'L' : 'M'}${xOf(CURVE_DAYS[k]).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
  const note = presets.find((x) => x.id === preset)?.note;

  const tone =
    result.band === 'high'
      ? 'border-red-600/60 bg-red-50 dark:bg-red-900/20'
      : result.band === 'intermediate'
        ? 'border-yellow-500/70 bg-yellow-50 dark:bg-yellow-900/20'
        : 'border-green-600/60 bg-green-50 dark:bg-green-900/20';

  return (
    <VisualFrame
      title="Platelet timeline and live 4Ts"
      teaches="Move the fall in time and depth and watch the 4Ts change. See why timing matters, why a fall on day 2 is not HIT, and what a biphasic course after bypass looks like."
      refs={['lo2006', 'cuker2012', 'ashHit2018', 'lilloLeLouet2004']}
    >
      <Pills
        label="Scenario"
        options={presets.map((x) => ({ id: x.id, label: x.label }))}
        value={preset}
        onChange={(id) => {
          setPreset(id);
          setP(presets.find((x) => x.id === id)!.p);
        }}
      />
      {note && <p className="text-sm text-muted-foreground">{note}</p>}

      <div className="overflow-hidden rounded-lg border bg-white">
        <svg viewBox="0 0 480 240" className="w-full h-auto block" role="img" aria-label={`Platelet count by day. Highest before the fall ${fall.highest}, nadir ${fall.nadir}, a ${fall.fallPercent}% fall starting on day ${p.onsetDay}.`}>
          <rect x={xOf(5) - 6} y={Y1} width={xOf(10) - xOf(5) + 12} height={Y0 - Y1} fill="#dcfce7" />
          <text x={(xOf(5) + xOf(10)) / 2} y={Y1 + 12} fontSize={10} textAnchor="middle" fill="#166534" fontWeight={600}>
            Typical HIT window, days 5–10
          </text>
          {[0, 100, 200, 300, 400].map((v) => (
            <g key={v}>
              <line x1={X0} x2={X1} y1={yOf(v)} y2={yOf(v)} stroke="#e2e8f0" />
              <text x={X0 - 6} y={yOf(v) + 3} fontSize={9} textAnchor="end" fill="#64748b">
                {v}
              </text>
            </g>
          ))}
          {CURVE_DAYS.map((d) => (
            <text key={d} x={xOf(d)} y={Y0 + 14} fontSize={9} textAnchor="middle" fill="#64748b">
              {d}
            </text>
          ))}
          <text x={(X0 + X1) / 2} y={Y0 + 28} fontSize={10} textAnchor="middle" fill="#334155">
            Day (heparin starts on day 0{p.bypass ? ', bypass on day 0' : ''})
          </text>
          <rect x={xOf(0)} y={Y1 - 16} width={X1 - xOf(0)} height={8} rx={4} fill="#86efac" />
          <text x={xOf(0) - 4} y={Y1 - 9} fontSize={9} textAnchor="end" fill="#166534">
            Heparin
          </text>
          <line x1={X0} x2={X1} y1={yOf(half)} y2={yOf(half)} stroke="#dc2626" strokeDasharray="5 4" />
          <text x={X1} y={yOf(half) - 4} fontSize={9} textAnchor="end" fill="#b91c1c">
            50% of {fall.highest}
          </text>
          <line x1={X0} x2={X1} y1={yOf(20)} y2={yOf(20)} stroke="#94a3b8" strokeDasharray="2 3" />
          <text x={X0 + 4} y={yOf(20) - 3} fontSize={9} fill="#475569">
            20
          </text>
          <line x1={xOf(p.onsetDay)} x2={xOf(p.onsetDay)} y1={Y1 + 17} y2={Y0} stroke="#7c3aed" strokeDasharray="3 3" />
          <path d={path} fill="none" stroke="#7c3aed" strokeWidth={2.5} strokeLinejoin="round" />
          {curve.map((v, k) => (
            <circle key={k} cx={xOf(CURVE_DAYS[k])} cy={yOf(v)} r={3} fill="#7c3aed" />
          ))}
          <text x={xOf(p.onsetDay) + 4} y={yOf(fall.nadir) + 16} fontSize={10} fill="#5b21b6" fontWeight={600}>
            nadir {fall.nadir}
          </text>
        </svg>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Range id="tl-base" label="Count before heparin" value={p.baseline} min={100} max={450} step={10} onChange={(v) => set({ baseline: v })} />
          <Range id="tl-onset" label="Day the fall starts" value={p.onsetDay} min={1} max={14} step={1} onChange={(v) => set({ onsetDay: v })} />
          <Range id="tl-nadir" label="Lowest count" value={p.nadir} min={5} max={300} step={5} onChange={(v) => set({ nadir: v })} />
          <div className="space-y-1">
            <p className="text-sm font-medium">Heparin before this admission</p>
            <Pills
              label="Previous heparin"
              options={[
                { id: 'none', label: 'None' },
                { id: 'within30', label: '≤30 days ago' },
                { id: '30to100', label: '30–100 days ago' },
              ]}
              value={p.exposure}
              onChange={(v) => set({ exposure: v })}
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={p.bypass} onChange={(e) => set({ bypass: e.target.checked })} />
            Cardiac surgery with bypass on day 0
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!p.countsClear} onChange={(e) => set({ countsClear: !e.target.checked })} />
            Counts missing around the fall
          </label>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <p className="text-sm font-medium">Thrombosis or other sequelae</p>
            <Pills
              label="Thrombosis points"
              options={[
                { id: '0', label: 'None' },
                { id: '1', label: 'Suspected' },
                { id: '2', label: 'New, proven' },
              ]}
              value={String(p.thrombosis) as '0' | '1' | '2'}
              onChange={(v) => set({ thrombosis: Number(v) as Pts })}
            />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium">Other cause for the fall</p>
            <Pills
              label="Other causes points"
              options={[
                { id: '2', label: 'None apparent' },
                { id: '1', label: 'Possible' },
                { id: '0', label: 'Definite' },
              ]}
              value={String(p.otherCauses) as '0' | '1' | '2'}
              onChange={(v) => set({ otherCauses: Number(v) as Pts })}
            />
          </div>

          <div className={cn('rounded-lg border-2 p-3 space-y-2', tone)} aria-live="polite">
            <div className="flex items-baseline justify-between">
              <p className="font-semibold">4Ts: {result.band}</p>
              <p className="text-2xl font-bold tabular-nums">{result.score}/8</p>
            </div>
            <ul className="text-sm space-y-0.5">
              <li>
                Thrombocytopenia <strong>{tPts}</strong>: fall {fall.fallPercent}% from {fall.highest}, nadir {fall.nadir}
              </li>
              <li>
                Timing <strong>{timPts}</strong>: {timingReason(p, timPts)}
              </li>
              <li>
                Thrombosis <strong>{p.thrombosis}</strong>, other causes <strong>{p.otherCauses}</strong>
              </li>
            </ul>
            <p className="text-sm">{result.meaning}.</p>
          </div>
          {p.bypass && (
            <p className={cn('text-sm rounded-md p-2', biphasic ? 'bg-red-50 dark:bg-red-900/20' : 'bg-muted/50')}>
              {biphasic
                ? 'Biphasic course: the count recovered after surgery, then fell again. In the post-bypass score study this pattern, and a fall starting 5 or more days after surgery, independently predicted HIT.'
                : 'No biphasic course: in the post-bypass score study, a fall without a recovery first was less suggestive of HIT than a biphasic one.'}
            </p>
          )}
        </div>
      </div>
    </VisualFrame>
  );
}
