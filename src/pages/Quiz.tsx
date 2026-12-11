import { useState } from 'react';
import { Link } from 'react-router-dom';
import { allQuestions, lessons } from '@/data/lessons';
import { QuestionCard } from '@/components/learn/QuestionCard';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store';
import { shuffleArray } from '@/lib/utils';

type Q = (typeof allQuestions)[number];

function buildExam(pool: Q[]) {
  return shuffleArray(pool).map((q) => ({ ...q, options: shuffleArray(q.options) }));
}

export function Quiz() {
  const { updateAssessmentScore } = useAppStore();
  const [round, setRound] = useState(0);
  const [exam, setExam] = useState(() => buildExam(allQuestions));
  const [pos, setPos] = useState(0);
  const [results, setResults] = useState<Record<string, boolean>>({});

  const current = exam[pos];
  const finished = pos >= exam.length;
  const answeredCurrent = current ? results[current.id] !== undefined : false;
  const correctCount = Object.values(results).filter(Boolean).length;

  const restart = (newPool: Q[]) => {
    setExam(buildExam(newPool));
    setRound((r) => r + 1);
    setPos(0);
    setResults({});
  };

  if (finished) {
    const missed = exam.filter((q) => !results[q.id]);
    const pct = Math.round((correctCount / exam.length) * 100);
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Mastery exam: {pct}%</h1>
        <p className="text-muted-foreground">
          {correctCount} of {exam.length} correct.{' '}
          {pct >= 85 ? 'Mastery level. Try the cases next.' : 'Review the modules below, then retry the questions you missed.'}
        </p>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-2.5">Module</th>
                <th className="text-left p-2.5">Score</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((l) => {
                const qs = exam.filter((q) => q.lessonId === l.id);
                if (qs.length === 0) return null;
                const c = qs.filter((q) => results[q.id]).length;
                return (
                  <tr key={l.id} className="border-t">
                    <td className="p-2.5">
                      <Link to={`/learn/${l.id}`} className="text-primary hover:underline">
                        {l.title}
                      </Link>
                    </td>
                    <td className={c === qs.length ? 'p-2.5 text-green-700 dark:text-green-400' : 'p-2.5'}>
                      {c}/{qs.length}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          {missed.length > 0 && (
            <Button onClick={() => restart(allQuestions.filter((q) => missed.some((m) => m.id === q.id)))}>
              Retry the {missed.length} missed
            </Button>
          )}
          <Button variant="outline" onClick={() => restart(allQuestions)}>
            New full exam
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Mastery exam</h1>
        <p className="text-muted-foreground">
          All {allQuestions.length} questions from the modules, shuffled. Each answer is explained.
        </p>
      </div>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden" aria-hidden="true">
          <div className="h-full bg-primary transition-all" style={{ width: `${(pos / exam.length) * 100}%` }} />
        </div>
        <span>
          {pos + 1}/{exam.length}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">From: {current.lessonTitle}</p>
      <QuestionCard
        key={`${round}-${current.id}`}
        question={current}
        onAnswered={(c) => {
          setResults((r) => ({ ...r, [current.id]: c }));
          updateAssessmentScore(`q:${current.id}`, c ? 1 : 0);
        }}
      />
      <Button className="w-full" disabled={!answeredCurrent} onClick={() => setPos((p) => p + 1)}>
        {pos === exam.length - 1 ? 'See results' : 'Next question'}
      </Button>
    </div>
  );
}
