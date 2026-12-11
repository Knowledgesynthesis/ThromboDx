import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { RefId } from '@/data/references';
import { RefList } from '@/components/learn/RefList';

export type Tone = 'low' | 'intermediate' | 'high' | 'neutral';

const toneClass: Record<Tone, string> = {
  low: 'border-green-600/60 bg-green-50 dark:bg-green-900/20',
  intermediate: 'border-yellow-500/70 bg-yellow-50 dark:bg-yellow-900/20',
  high: 'border-red-600/60 bg-red-50 dark:bg-red-900/20',
  neutral: 'border-border bg-muted/40',
};

export function ResultBox({
  tone,
  title,
  score,
  children,
}: {
  tone: Tone;
  title: string;
  score?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('rounded-lg border-2 p-4 space-y-2', toneClass[tone])} aria-live="polite">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-semibold">{title}</p>
        {score && <p className="text-2xl font-bold tabular-nums">{score}</p>}
      </div>
      {children && <div className="text-sm space-y-1.5">{children}</div>}
    </div>
  );
}

export function CheckItem({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label
      className={cn(
        'flex items-start gap-3 rounded-md border p-3 cursor-pointer transition-colors',
        checked ? 'border-primary bg-primary/5' : 'hover:bg-accent'
      )}
    >
      <input
        type="checkbox"
        className="mt-1 h-4 w-4 accent-current"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="flex-1">
        <span className="font-medium text-sm">{label}</span>
        {hint && <span className="block text-xs text-muted-foreground mt-0.5">{hint}</span>}
      </span>
      <span className="text-sm font-semibold tabular-nums text-muted-foreground">+1</span>
    </label>
  );
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  unit,
  hint,
  step = 'any',
  min = 0,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  unit?: ReactNode;
  hint?: string;
  step?: string;
  min?: number;
}) {
  const n = Number(value);
  const invalid = value !== '' && (!Number.isFinite(n) || n < min);
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          className={cn(
            'flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            invalid ? 'border-red-600' : 'border-input'
          )}
        />
        {unit && <span className="text-sm text-muted-foreground whitespace-nowrap">{unit}</span>}
      </div>
      {invalid && <p className="text-xs text-red-600">Enter a number of {min} or more.</p>}
      {hint && !invalid && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function Sources({ ids }: { ids: RefId[] }) {
  return (
    <details className="rounded-md border p-3 text-sm">
      <summary className="cursor-pointer font-medium">Sources</summary>
      <div className="mt-2">
        <RefList ids={ids} />
      </div>
    </details>
  );
}
