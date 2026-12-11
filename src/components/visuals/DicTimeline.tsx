import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { overtDicScore, sicScore } from '@/lib/scores';
import { VisualFrame } from './parts';

interface Point {
  label: string;
  platelets: number;
  inr: number;
  ptProlongationSec: number;
  fibrinogenGL: number;
  dDimerTimesUln: number;
  sofa4: number;
  text: string;
}

const points: Point[] = [
  {
    label: 'Arrival',
    platelets: 180,
    inr: 1.2,
    ptProlongationSec: 1.5,
    fibrinogenGL: 4.5,
    dDimerTimesUln: 2,
    sofa4: 2,
    text: 'Septic shock from pneumonia. Platelets are still normal; one organ is failing. Neither score is positive yet.',
  },
  {
    label: '12 hours',
    platelets: 130,
    inr: 1.35,
    ptProlongationSec: 2.5,
    fibrinogenGL: 3.8,
    dDimerTimesUln: 4,
    sofa4: 3,
    text: 'SIC reaches 4 points, but platelets and INR give only 2 of them. SIC needs more than 2 from those two, so it is still negative.',
  },
  {
    label: '24 hours',
    platelets: 95,
    inr: 1.5,
    ptProlongationSec: 3.5,
    fibrinogenGL: 2.8,
    dDimerTimesUln: 6,
    sofa4: 5,
    text: 'SIC is now positive. The overt DIC score is 4, still below 5. This is the earlier window that SIC is designed to catch.',
  },
  {
    label: '48 hours',
    platelets: 45,
    inr: 2.0,
    ptProlongationSec: 7,
    fibrinogenGL: 0.9,
    dDimerTimesUln: 12,
    sofa4: 8,
    text: 'Overt DIC. Fibrinogen has finally fallen below 1 g/L after starting high as an acute-phase protein; the trend gave the warning a day earlier.',
  },
  {
    label: 'Day 5',
    platelets: 120,
    inr: 1.3,
    ptProlongationSec: 2,
    fibrinogenGL: 3.0,
    dDimerTimesUln: 5,
    sofa4: 2,
    text: 'Source control and antibiotics worked. Both scores fall below their cut-offs. Treating the cause is what reverses DIC.',
  },
];

function Spark({ title, values, unit, idx, max, low }: { title: string; values: number[]; unit: string; idx: number; max: number; low?: boolean }) {
  const w = 150;
  const h = 46;
  const x = (k: number) => 8 + (k / (values.length - 1)) * (w - 16);
  const y = (v: number) => h - 6 - (Math.min(v, max) / max) * (h - 14);
  const d = values.map((v, k) => `${k ? 'L' : 'M'}${x(k).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return (
    <div className="rounded-md border p-2">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{title}</span>
        <span className="font-semibold tabular-nums">
          {values[idx]} {unit}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto text-foreground" aria-hidden="true">
        <path d={d} fill="none" stroke={low ? '#2563eb' : '#dc2626'} strokeWidth={2} />
        {values.map((v, k) => (
          <circle
            key={k}
            cx={x(k)}
            cy={y(v)}
            r={k === idx ? 5 : 2.5}
            fill={low ? '#2563eb' : '#dc2626'}
            stroke={k === idx ? 'currentColor' : 'none'}
            strokeWidth={2}
          />
        ))}
      </svg>
    </div>
  );
}

function Gauge({ title, score, max, cut, positive, parts }: {
  title: string; score: number; max: number; cut: number; positive: boolean; parts: { name: string; pts: number }[];
}) {
  return (
    <div className={cn('rounded-lg border-2 p-3 space-y-2', positive ? 'border-red-600/60 bg-red-50 dark:bg-red-900/20' : 'border-border')}>
      <div className="flex items-baseline justify-between">
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-xl font-bold tabular-nums">
          {score}
          <span className="text-sm font-normal text-muted-foreground">/{max}</span>
        </p>
      </div>
      <div className="relative h-3 rounded-full bg-muted" aria-hidden="true">
        <div
          className={cn('absolute inset-y-0 left-0 rounded-full transition-all', positive ? 'bg-red-600' : 'bg-amber-500')}
          style={{ width: `${(score / max) * 100}%` }}
        />
        <div className="absolute inset-y-[-3px] w-0.5 bg-foreground" style={{ left: `${(cut / max) * 100}%` }} />
      </div>
      <p className="text-xs text-muted-foreground">
        {parts.map((p) => `${p.name} ${p.pts}`).join(' · ')} — cut-off {cut}
      </p>
      <p className={cn('text-sm font-semibold', positive ? 'text-red-700 dark:text-red-300' : 'text-muted-foreground')}>
        {positive ? 'Positive' : 'Not positive'}
      </p>
    </div>
  );
}

export function DicTimeline() {
  const [idx, setIdx] = useState(0);
  const pt = points[idx];
  const overt = overtDicScore(pt);
  const sic = sicScore(pt);

  return (
    <VisualFrame
      title="DIC over time"
      teaches="Slide through 5 days of septic shock. Watch the lab trends and see the SIC score turn positive a day before overt DIC, then both fall as the cause is treated."
      refs={['isthDic2025', 'sic2019']}
    >
      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={points.length - 1}
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          className="w-full accent-[hsl(var(--primary))]"
          aria-label="Time point"
          aria-valuetext={pt.label}
        />
        <div className="flex justify-between text-xs">
          {points.map((p, k) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setIdx(k)}
              className={cn('px-1', k === idx ? 'font-bold text-primary' : 'text-muted-foreground')}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-sm min-h-[3rem]" aria-live="polite">
        <strong>{pt.label}:</strong> {pt.text}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <Spark title="Platelets" unit="×10⁹/L" values={points.map((p) => p.platelets)} idx={idx} max={200} low />
        <Spark title="Fibrinogen" unit="g/L" values={points.map((p) => p.fibrinogenGL)} idx={idx} max={5} low />
        <Spark title="D-dimer" unit="× ULN" values={points.map((p) => p.dDimerTimesUln)} idx={idx} max={14} />
        <Spark title="INR" unit="" values={points.map((p) => p.inr)} idx={idx} max={2.2} />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Gauge
          title="Sepsis-induced coagulopathy (SIC)"
          score={sic.score}
          max={6}
          cut={4}
          positive={sic.positive}
          parts={[
            { name: 'platelets', pts: sic.points.platelets },
            { name: 'INR', pts: sic.points.inr },
            { name: 'SOFA', pts: sic.points.sofa },
          ]}
        />
        <Gauge
          title="ISTH overt DIC (2025)"
          score={overt.score}
          max={8}
          cut={5}
          positive={overt.overt}
          parts={[
            { name: 'platelets', pts: overt.points.platelets },
            { name: 'D-dimer', pts: overt.points.dDimer },
            { name: 'PT', pts: overt.points.pt },
            { name: 'fibrinogen', pts: overt.points.fibrinogen },
          ]}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        A teaching case, not a real patient. SOFA here is the sum of the respiratory, cardiovascular, hepatic and renal items,
        capped at 2 points in SIC.{' '}
        <Link to="/calculators?tab=dic" className="text-primary hover:underline">
          Score your own patient
        </Link>
        .
      </p>
    </VisualFrame>
  );
}
