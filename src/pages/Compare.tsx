import { useState } from 'react';
import { conditions, compareRows, compareRefs, type ConditionId } from '@/data/comparisonData';
import { RefList } from '@/components/learn/RefList';
import { cn } from '@/lib/utils';

export function Compare() {
  const [shown, setShown] = useState<ConditionId[]>(conditions.map((c) => c.id));
  const toggle = (id: ConditionId) =>
    setShown((s) => (s.includes(id) ? (s.length > 1 ? s.filter((x) => x !== id) : s) : conditions.map((c) => c.id).filter((x) => x === id || s.includes(x))));
  const cols = conditions.filter((c) => shown.includes(c.id));

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Comparison table</h1>
        <p className="text-muted-foreground">
          Six causes of low platelets side by side. Tap a name to hide or show its column; on a phone, compare two at a
          time.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Columns shown">
        {conditions.map((c) => {
          const on = shown.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(c.id)}
              className={cn(
                'rounded-full border px-3 py-1 text-sm transition-colors',
                on ? 'bg-primary text-primary-foreground border-primary' : 'text-muted-foreground hover:bg-accent'
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-muted/60">
              <th scope="col" className="sticky left-0 z-10 bg-muted p-3 text-left font-semibold min-w-[7.5rem]">
                Feature
              </th>
              {cols.map((c) => (
                <th key={c.id} scope="col" className="p-3 text-left font-semibold min-w-[11rem]">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r) => (
              <tr key={r.feature} className="border-t align-top">
                <th scope="row" className="sticky left-0 z-10 bg-background p-3 text-left font-medium">
                  {r.feature}
                </th>
                {cols.map((c) => (
                  <td key={c.id} className="p-3 text-muted-foreground">
                    {r.cells[c.id]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <details className="rounded-lg border p-4">
        <summary className="cursor-pointer font-medium">Sources</summary>
        <div className="mt-3">
          <RefList ids={compareRefs} />
        </div>
      </details>
    </div>
  );
}
