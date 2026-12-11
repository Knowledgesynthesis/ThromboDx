import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RefId } from '@/data/references';
import { RefList } from '@/components/learn/RefList';
import { dirClass, dirGlyph, dirWords, type Dir } from './visualUtils';

/** Frame shared by every visual. */
export function VisualFrame({
  title,
  teaches,
  children,
  refs,
  id,
}: {
  title: string;
  teaches: string;
  children: ReactNode;
  refs?: RefId[];
  id?: string;
}) {
  return (
    <figure id={id} className="rounded-xl border-2 border-primary/30 bg-card p-3 sm:p-5 space-y-4 scroll-mt-20">
      <figcaption>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Interactive</p>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{teaches}</p>
      </figcaption>
      {children}
      {refs && refs.length > 0 && (
        <details className="text-xs">
          <summary className="cursor-pointer text-muted-foreground">Sources for this visual</summary>
          <div className="mt-2">
            <RefList ids={refs} compact />
          </div>
        </details>
      )}
    </figure>
  );
}

/** Pill buttons for picking one option. */
export function Pills<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'rounded-full border px-3 py-1 text-sm transition-colors',
            value === o.id
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-background hover:bg-accent'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Previous / play / next controls with step dots. */
export function Stepper({
  step,
  total,
  onStep,
  playing,
  onPlay,
}: {
  step: number;
  total: number;
  onStep: (n: number) => void;
  playing: boolean;
  onPlay: (p: boolean) => void;
}) {
  const btn =
    'inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background hover:bg-accent disabled:opacity-40';
  return (
    <div className="flex items-center gap-2">
      <button type="button" className={btn} onClick={() => onStep(step - 1)} disabled={step === 0} aria-label="Previous step">
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => (step === total - 1 && !playing ? (onStep(0), onPlay(true)) : onPlay(!playing))}
        aria-label={playing ? 'Pause' : step === total - 1 ? 'Replay' : 'Play'}
      >
        {playing ? <Pause className="h-4 w-4" /> : step === total - 1 ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => onStep(step + 1)}
        disabled={step === total - 1}
        aria-label="Next step"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
      <div className="flex gap-1.5 ml-1" aria-hidden="true">
        {Array.from({ length: total }, (_, k) => (
          <button
            key={k}
            type="button"
            tabIndex={-1}
            onClick={() => onStep(k)}
            className={cn('h-2.5 rounded-full transition-all', k === step ? 'w-6 bg-primary' : 'w-2.5 bg-muted-foreground/30')}
          />
        ))}
      </div>
      <span className="text-xs text-muted-foreground ml-auto tabular-nums">
        Step {step + 1} of {total}
      </span>
    </div>
  );
}

/** A row of lab tiles that change with each step. */
export function LabStrip({ labs }: { labs: { name: string; dir: Dir; note?: string }[] }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-1.5" aria-live="polite">
      {labs.map((l) => (
        <div key={l.name} className="rounded-md border p-1.5 text-center">
          <p className="text-[11px] leading-tight text-muted-foreground">{l.name}</p>
          <p
            className={cn('mt-1 rounded text-sm font-bold transition-colors', dirClass[l.dir])}
            aria-label={`${l.name}: ${l.note ?? dirWords[l.dir]}`}
          >
            {l.note ?? dirGlyph[l.dir]}
          </p>
        </div>
      ))}
    </div>
  );
}
