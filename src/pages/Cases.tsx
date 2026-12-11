import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { cases } from '@/data/casesData';
import { useAppStore } from '@/store';

export function Cases() {
  const { progress } = useAppStore();
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Cases</h1>
        <p className="text-muted-foreground">
          Each case unfolds step by step. Commit to an answer, read why each option is right or wrong, then see what
          happened next.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {cases.map((c) => {
          const done = progress.completedCases.includes(c.id);
          const qs = c.steps.filter((s) => s.question).length;
          return (
            <Link
              key={c.id}
              to={`/cases/${c.id}`}
              className="rounded-lg border bg-card p-5 hover:border-primary transition-colors group space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {c.topic} · {c.patient}
                </p>
                {done && <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" aria-label="Completed" />}
              </div>
              <p className="font-semibold text-lg group-hover:text-primary">{c.title}</p>
              <p className="text-sm text-muted-foreground">{c.summary}</p>
              <p className="text-xs text-muted-foreground">{qs} decisions</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
