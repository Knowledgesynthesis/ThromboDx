import { useSearchParams } from 'react-router-dom';
import { TtpPretest } from '@/components/calculators/TtpPretest';
import { DicScores } from '@/components/calculators/DicScores';
import { FourTs } from '@/components/calculators/FourTs';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'plasmic', label: 'TTP: PLASMIC + French', component: TtpPretest },
  { id: 'dic', label: 'DIC: ISTH 2025 + SIC', component: DicScores },
  { id: 'hit', label: 'HIT: 4Ts', component: FourTs },
] as const;

export function Calculators() {
  const [params, setParams] = useSearchParams();
  const active = tabs.find((t) => t.id === params.get('tab')) ?? tabs[0];
  const Active = active.component;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Calculators</h1>
        <p className="text-muted-foreground">
          Validated scores with the action each result calls for. Every threshold is unit-tested against its source paper.
        </p>
      </div>

      <div role="tablist" aria-label="Calculators" className="flex flex-wrap gap-2 border-b pb-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === active.id}
            onClick={() => setParams({ tab: t.id }, { replace: true })}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              t.id === active.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" key={active.id}>
        <Active />
      </div>
    </div>
  );
}
