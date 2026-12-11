import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fingerprints, fingerprintTests, type Fingerprint } from '@/data/fingerprints';
import { Pills, VisualFrame } from './parts';
import { dirClass, dirGlyph, dirWords } from './visualUtils';

type Mode = 'compare' | 'game';

function shuffled<T>(xs: T[]) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Legend() {
  const items = ['up2', 'up', 'normal', 'down', 'down2', 'var', 'pos', 'neg'] as const;
  return (
    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
      {items.map((d) => (
        <span key={d} className="inline-flex items-center gap-1">
          <span className={cn('inline-block w-6 rounded text-center font-bold', dirClass[d])}>{dirGlyph[d]}</span>
          {dirWords[d]}
        </span>
      ))}
    </div>
  );
}

function Compare() {
  const [picked, setPicked] = useState<string[]>(['ttp', 'dic']);
  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-2)));
  const chosen = fingerprints.filter((f) => picked.includes(f.id));
  const differs = (t: (typeof fingerprintTests)[number]) =>
    chosen.length === 2 && chosen[0].pattern[t] !== chosen[1].pattern[t];

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Tap two column headings. Rows where they differ light up: those are the tests that separate them.
      </p>
      <div className="overflow-x-auto rounded-lg border">
        <table className="text-xs sm:text-sm border-collapse w-full">
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 bg-card p-1.5 text-left font-semibold min-w-[92px]">
                Test
              </th>
              {fingerprints.map((f) => (
                <th key={f.id} scope="col" className="p-1">
                  <button
                    type="button"
                    onClick={() => toggle(f.id)}
                    aria-pressed={picked.includes(f.id)}
                    className={cn(
                      'w-full rounded px-1.5 py-1 font-semibold whitespace-nowrap',
                      picked.includes(f.id) ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-accent'
                    )}
                  >
                    {f.short}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {fingerprintTests.map((t) => (
              <tr key={t} className={cn(differs(t) && 'bg-yellow-100 dark:bg-yellow-900/30')}>
                <th scope="row" className={cn('sticky left-0 p-1.5 text-left font-medium', differs(t) ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-card')}>
                  {t}
                </th>
                {fingerprints.map((f) => (
                  <td key={f.id} className={cn('p-1 text-center', !picked.includes(f.id) && picked.length === 2 && 'opacity-35')}>
                    <span
                      className={cn('inline-block w-9 rounded py-0.5 font-bold', dirClass[f.pattern[t]])}
                      aria-label={`${f.name}, ${t}: ${dirWords[f.pattern[t]]}`}
                    >
                      {dirGlyph[f.pattern[t]]}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Legend />
      <div className="grid sm:grid-cols-2 gap-2" aria-live="polite">
        {chosen.map((f) => (
          <div key={f.id} className="rounded-md border p-3 text-sm space-y-1">
            <p className="font-semibold">{f.name}</p>
            <p className="text-muted-foreground">{f.clue}</p>
            <p>
              <span className="font-medium">Key test:</span> {f.keyTest}
            </p>
            <Link to={f.lesson} className="text-xs text-primary hover:underline">
              Open the lesson
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function Game() {
  const deck = useMemo(() => shuffled(fingerprints), []);
  const [k, setK] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, seen: 0 });
  const f: Fingerprint = deck[k % deck.length];
  const [options, setOptions] = useState(() => shuffled(fingerprints.map((x) => ({ id: x.id, short: x.short }))));

  const choose = (id: string) => {
    if (answer) return;
    setAnswer(id);
    setScore((s) => ({ right: s.right + (id === f.id ? 1 : 0), seen: s.seen + 1 }));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold">Name this pattern</p>
        <p className="text-sm tabular-nums text-muted-foreground">
          {score.right} / {score.seen} right
        </p>
      </div>
      <p className="text-sm rounded-md bg-muted/50 p-2">{f.context}</p>
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
        {fingerprintTests.map((t) => (
          <div key={t} className="rounded-md border p-1 text-center">
            <p className="text-[10px] leading-tight text-muted-foreground h-6 flex items-center justify-center">{t}</p>
            <p className={cn('mt-1 rounded text-sm font-bold', dirClass[f.pattern[t]])} aria-label={`${t}: ${dirWords[f.pattern[t]]}`}>
              {dirGlyph[f.pattern[t]]}
            </p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => choose(o.id)}
            disabled={Boolean(answer)}
            className={cn(
              'rounded-md border px-2 py-2 text-sm',
              answer && o.id === f.id && 'border-green-600 bg-green-50 dark:bg-green-900/30',
              answer && o.id === answer && o.id !== f.id && 'border-red-600 bg-red-50 dark:bg-red-900/30',
              !answer && 'hover:bg-accent'
            )}
          >
            {o.short}
          </button>
        ))}
      </div>
      {answer && (
        <div className="space-y-2 text-sm" aria-live="polite">
          <p className="flex gap-2">
            {answer === f.id ? (
              <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
            )}
            <span>
              <strong>{f.name}.</strong> {f.clue} Key test: {f.keyTest}.
            </span>
          </p>
          <button
            type="button"
            onClick={() => {
              setK(k + 1);
              setAnswer(null);
              setOptions(shuffled(options));
            }}
            className="rounded-md bg-primary px-3 py-2 text-primary-foreground"
          >
            Next pattern
          </button>
        </div>
      )}
    </div>
  );
}

export function LabFingerprints() {
  const [mode, setMode] = useState<Mode>('compare');
  return (
    <VisualFrame
      title="Lab fingerprints"
      teaches="Each cause of low platelets leaves a typical pattern across ten common tests. Compare any two side by side, then test yourself on unlabelled patterns."
      refs={['isthTtpDx2020', 'kdigoAhus2017', 'isthDic2025', 'icrItp2019', 'ashHit2018']}
    >
      <Pills
        label="Mode"
        options={[
          { id: 'compare', label: 'Compare' },
          { id: 'game', label: 'Name the pattern' },
        ]}
        value={mode}
        onChange={setMode}
      />
      {mode === 'compare' ? <Compare /> : <Game />}
      <p className="text-xs text-muted-foreground">
        These are typical patterns at presentation. Real patients overlap, and one test never makes the diagnosis.
      </p>
    </VisualFrame>
  );
}
