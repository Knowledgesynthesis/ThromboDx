import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, AlertTriangle, Wrench } from 'lucide-react';
import { lessons } from '@/data/lessons';
import { useAppStore } from '@/store';
import { Rich } from '@/components/learn/Rich';
import { QuestionCard } from '@/components/learn/QuestionCard';
import { RefList } from '@/components/learn/RefList';
import { VisualBlock } from '@/components/visuals/VisualBlock';
import { Button } from '@/components/ui/Button';
import { lessonScore } from '@/lib/progress';

export function Lesson() {
  const { id } = useParams();
  const { progress, updateAssessmentScore, completeLesson } = useAppStore();
  const index = lessons.findIndex((l) => l.id === id);
  const lesson = lessons[index];

  if (!lesson) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold">Lesson not found</h1>
        <Link to="/learn" className="text-primary hover:underline">
          Back to all lessons
        </Link>
      </div>
    );
  }

  const prev = lessons[index - 1];
  const next = lessons[index + 1];
  const qIds = lesson.quiz.map((q) => q.id);

  const onAnswered = (qid: string, correct: boolean) => {
    updateAssessmentScore(`q:${qid}`, correct ? 1 : 0);
    const scores = { ...useAppStore.getState().progress.assessmentScores, [`q:${qid}`]: correct ? 1 : 0 };
    if (lessonScore(scores, qIds).answered === qIds.length) completeLesson(lesson.id);
  };

  const s = lessonScore(progress.assessmentScores, qIds);

  return (
    <article className="max-w-3xl mx-auto space-y-8">
      <div>
        <Link to="/learn" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="h-3.5 w-3.5" /> All lessons
        </Link>
        <h1 className="text-3xl font-bold mt-2">{lesson.title}</h1>
        <p className="text-muted-foreground mt-2">{lesson.goal}</p>
        <p className="text-xs text-muted-foreground mt-1">{lesson.minutes} minutes</p>
      </div>

      {lesson.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="text-xl font-semibold">{section.heading}</h2>
          {section.body?.map((p, i) => (
            <p key={i} className="text-muted-foreground leading-relaxed">
              <Rich text={p} />
            </p>
          ))}
          {section.bullets && (
            <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
              {section.bullets.map((b, i) => (
                <li key={i} className="leading-relaxed">
                  <Rich text={b} />
                </li>
              ))}
            </ul>
          )}
          {section.table && (
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    {section.table.headers.map((h, i) => (
                      <th key={i} scope="col" className="text-left p-2.5 font-semibold align-bottom min-w-[120px]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, r) => (
                    <tr key={r} className="border-t align-top">
                      {row.map((cell, c) => (
                        <td key={c} className={c === 0 ? 'p-2.5 font-medium' : 'p-2.5 text-muted-foreground'}>
                          <Rich text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.visual && <VisualBlock spec={section.visual} />}
        </section>
      ))}

      <section className="rounded-lg border border-yellow-500/50 bg-yellow-50 dark:bg-yellow-900/20 p-4 space-y-2">
        <h2 className="font-semibold flex items-center gap-2 text-yellow-900 dark:text-yellow-300">
          <AlertTriangle className="h-4 w-4" /> Pitfalls
        </h2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-yellow-900 dark:text-yellow-200">
          {lesson.pitfalls.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </section>

      {lesson.tools && (
        <div className="flex flex-wrap gap-2">
          {lesson.tools.map((t) => (
            <Link key={t.to} to={t.to}>
              <Button variant="outline" size="sm">
                <Wrench className="h-4 w-4 mr-2" /> {t.label}
              </Button>
            </Link>
          ))}
        </div>
      )}

      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold">Check yourself</h2>
          <span className="text-sm text-muted-foreground">
            {s.correct}/{s.total} correct
          </span>
        </div>
        {lesson.quiz.map((q, i) => (
          <QuestionCard key={q.id} question={q} index={i} onAnswered={(c) => onAnswered(q.id, c)} />
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Sources</h2>
        <RefList ids={lesson.refs} />
      </section>

      <nav className="flex justify-between gap-3 border-t pt-4" aria-label="Lesson navigation">
        {prev ? (
          <Link to={`/learn/${prev.id}`} className="text-sm text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="h-3.5 w-3.5" /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/learn/${next.id}`} className="text-sm text-primary hover:underline inline-flex items-center gap-1 text-right">
            {next.title} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <Link to="/quiz" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
            Mastery exam <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </nav>
    </article>
  );
}
