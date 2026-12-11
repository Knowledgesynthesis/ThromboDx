import { useMemo, useState, type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MAP_ROOT, mapNodes, type MapNode } from '@/data/diagnosticMap';
import { VisualFrame } from './parts';

const toneClass = {
  urgent: 'border-red-600/60 bg-red-50 dark:bg-red-900/20',
  act: 'border-yellow-500/70 bg-yellow-50 dark:bg-yellow-900/20',
  calm: 'border-green-600/60 bg-green-50 dark:bg-green-900/20',
};

const toneDot = { urgent: 'bg-red-600', act: 'bg-yellow-500', calm: 'bg-green-600' };

function parents() {
  const p: Record<string, { parent: string; label: string }> = {};
  for (const n of Object.values(mapNodes)) for (const o of n.options ?? []) p[o.to] = { parent: n.id, label: o.label };
  return p;
}

function trailTo(id: string, par: ReturnType<typeof parents>) {
  const t = [id];
  while (par[t[0]]) t.unshift(par[t[0]].parent);
  return t;
}

function Overview({ trail, onJump }: { trail: string[]; onJump: (id: string) => void }) {
  const current = trail[trail.length - 1];
  const render = (n: MapNode, via?: string): ReactElement => {
    const onPath = trail.includes(n.id);
    return (
      <li key={n.id} className="space-y-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {via && <span className="text-[11px] text-muted-foreground">{via} →</span>}
          <button
            type="button"
            onClick={() => onJump(n.id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs',
              onPath ? 'border-primary bg-primary/10 font-semibold' : 'hover:bg-accent',
              n.id === current && 'ring-2 ring-primary'
            )}
          >
            {n.result && <span className={cn('h-2 w-2 rounded-full', toneDot[n.result.tone])} aria-hidden="true" />}
            {n.short}
          </button>
        </div>
        {n.options && (
          <ul className={cn('ml-3 pl-3 border-l-2 space-y-1', onPath ? 'border-primary/50' : 'border-border')}>
            {n.options.map((o) => render(mapNodes[o.to], o.label.split(/[,:]/)[0]))}
          </ul>
        )}
      </li>
    );
  };
  return <ul className="text-sm">{render(mapNodes[MAP_ROOT])}</ul>;
}

export function DiagnosticMap() {
  const par = useMemo(parents, []);
  const [trail, setTrail] = useState<string[]>([MAP_ROOT]);
  const node = mapNodes[trail[trail.length - 1]];

  return (
    <VisualFrame
      title="Diagnostic map"
      teaches="Answer one question at a time and watch your route light up on the whole map. Every cause of low platelets in this site is one branch."
      refs={['isthTtpDx2020', 'isthDic2025', 'ashHit2018', 'icrItp2019', 'kdigoAhus2017']}
    >
      <div className="grid md:grid-cols-[1fr_1fr] gap-5">
        <div className="space-y-2">
          {trail.slice(0, -1).map((id, k) => {
            const next = trail[k + 1];
            return (
              <div key={id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => setTrail(trail.slice(0, k + 1))}
                  className="w-full rounded-md border bg-muted/40 p-2 text-left text-sm hover:bg-accent"
                  title="Go back to this question"
                >
                  <span className="text-muted-foreground">{mapNodes[id].question}</span>
                  <span className="block font-medium">{par[next]?.label}</span>
                </button>
                <ArrowDown className="h-4 w-4 mx-auto text-muted-foreground" aria-hidden="true" />
              </div>
            );
          })}
          {node.question ? (
            <div className="rounded-lg border-2 border-primary/50 p-3 space-y-2" aria-live="polite">
              <p className="font-semibold">{node.question}</p>
              {node.why && <p className="text-sm text-muted-foreground">{node.why}</p>}
              <div className="grid gap-1.5">
                {node.options!.map((o) => (
                  <button
                    key={o.to}
                    type="button"
                    onClick={() => setTrail([...trail, o.to])}
                    className="rounded-md border px-3 py-2 text-left text-sm hover:bg-accent"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            node.result && (
              <div className={cn('rounded-lg border-2 p-3 space-y-2', toneClass[node.result.tone])} aria-live="polite">
                <p className="font-semibold">{node.result.title}</p>
                <p className="text-sm">{node.result.action}</p>
                <div className="flex flex-wrap gap-3 text-sm">
                  {node.result.lesson && (
                    <Link to={node.result.lesson} className="text-primary hover:underline">
                      Open the lesson
                    </Link>
                  )}
                  {node.result.tool && (
                    <Link to={node.result.tool.to} className="text-primary hover:underline">
                      {node.result.tool.label}
                    </Link>
                  )}
                </div>
              </div>
            )
          )}
          {trail.length > 1 && (
            <button
              type="button"
              onClick={() => setTrail([MAP_ROOT])}
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Start again
            </button>
          )}
        </div>
        <div className="rounded-lg border p-3 overflow-x-auto">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Whole map (tap to jump)</p>
          <Overview trail={trail} onJump={(id) => setTrail(trailTo(id, par))} />
          <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-red-600" /> act today
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-yellow-500" /> needs a decision
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-green-600" /> lower urgency
            </span>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}
