import { useEffect, useRef, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { cases, type CaseLab } from '@/data/casesData';
import { lessons } from '@/data/lessons';
import { QuestionCard } from '@/components/learn/QuestionCard';
import { RefList } from '@/components/learn/RefList';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

function Labs({ labs }: { labs: CaseLab[] }) {
  return (
    <div className="rounded-md border overflow-hidden">
      <table className="w-full text-sm">
        <tbody>
          {labs.map((l) => (
            <tr key={l.name} className="border-b last:border-0">
              <td className="px-3 py-1.5 text-muted-foreground">{l.name}</td>
              <td className={cn('px-3 py-1.5 text-right font-medium tabular-nums', l.flag && 'text-red-600 dark:text-red-400')}>
                {l.value}
                {l.flag && <span className="ml-1 text-xs">{l.flag === 'H' ? '↑' : '↓'}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CasePlayer() {
  const { id } = useParams();
  return <CaseRun key={id} id={id} />;
}

function CaseRun({ id }: { id?: string }) {
  const c = cases.find((x) => x.id === id);
  const { completeCase, updateAssessmentScore } = useAppStore();
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState<Record<number, boolean>>({});
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step > 0 || done) bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step, done]);

  if (!c) return <Navigate to="/cases" replace />;
  const lesson = lessons.find((l) => l.id === c.lessonId);
  const current = c.steps[step];
  const canContinue = !current.question || answered[step] !== undefined;
  const correctCount = Object.values(answered).filter(Boolean).length;
  const questionCount = c.steps.filter((s) => s.question).length;
  const idx = cases.indexOf(c);
  const next = cases[idx + 1];

  const restart = () => {
    setStep(0);
    setAnswered({});
    setDone(false);
    setRun((r) => r + 1);
    window.scrollTo(0, 0);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link to="/cases" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All cases
      </Link>
      <div>
        <p className="text-sm text-muted-foreground">
          {c.topic} · {c.patient}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold mt-1">{c.title}</h1>
      </div>

      <div className="flex gap-1.5" aria-label={`Step ${step + 1} of ${c.steps.length}`}>
        {c.steps.map((_, i) => (
          <div key={i} className={cn('h-1.5 flex-1 rounded-full', i < step || done ? 'bg-primary' : i === step ? 'bg-primary/50' : 'bg-muted')} />
        ))}
      </div>

      {c.steps.slice(0, step + 1).map((s, i) => (
        <section key={`${run}-${i}`} className="space-y-3 scroll-mt-20" ref={i === step ? bottom : undefined}>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">{s.label}</h2>
          <p className="leading-relaxed">{s.text}</p>
          {s.labs && <Labs labs={s.labs} />}
          {s.question && (
            <QuestionCard
              question={{ id: `${c.id}-${i}`, stem: s.question.prompt, options: s.question.options }}
              onAnswered={(ok) => {
                setAnswered((a) => ({ ...a, [i]: ok }));
                updateAssessmentScore(`case:${c.id}:${i}`, ok ? 1 : 0);
              }}
            />
          )}
          {s.after && (answered[i] !== undefined || !s.question) && (
            <p className="rounded-md bg-muted/50 p-3 text-sm">{s.after}</p>
          )}
        </section>
      ))}

      {!done && (
        <Button
          className="w-full"
          disabled={!canContinue}
          onClick={() => {
            if (step < c.steps.length - 1) setStep(step + 1);
            else {
              setDone(true);
              completeCase(c.id);
            }
          }}
        >
          {canContinue ? (step < c.steps.length - 1 ? 'Continue' : 'Finish and debrief') : 'Choose an answer to continue'}
        </Button>
      )}

      {done && (
        <section className="rounded-lg border-2 border-primary/40 bg-card p-5 space-y-4 scroll-mt-20" ref={bottom}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-semibold">Debrief</h2>
            <span className="text-sm text-muted-foreground tabular-nums">
              {correctCount}/{questionCount} correct first time
            </span>
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            {c.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <details>
            <summary className="cursor-pointer text-sm font-medium">Sources</summary>
            <div className="mt-2">
              <RefList ids={c.refs} />
            </div>
          </details>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={restart}>
              <RotateCcw className="mr-2 h-4 w-4" /> Try again
            </Button>
            {lesson && (
              <Link to={`/learn/${lesson.id}`}>
                <Button variant="outline">Review: {lesson.title}</Button>
              </Link>
            )}
            {next && (
              <Link to={`/cases/${next.id}`}>
                <Button>
                  Next case <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
