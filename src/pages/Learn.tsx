import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import { lessons, allQuestions } from '@/data/lessons';
import { useAppStore } from '@/store';
import { Button } from '@/components/ui/Button';
import { lessonScore } from '@/lib/progress';

export function Learn() {
  const { progress } = useAppStore();
  const total = lessonScore(progress.assessmentScores, allQuestions.map((q) => q.id));

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Learn</h1>
        <p className="text-muted-foreground">
          Eight short modules, in the order you would think at the bedside. Each ends with questions that explain every
          option. Then test yourself on the mastery exam.
        </p>
      </div>

      <div className="rounded-lg border bg-card p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <p className="font-semibold">Your progress</p>
          <p className="text-sm text-muted-foreground">
            {total.answered} of {total.total} questions answered, {total.correct} correct.
          </p>
        </div>
        <Link to="/quiz">
          <Button className="w-full sm:w-auto">
            <GraduationCap className="h-4 w-4 mr-2" /> Mastery exam
          </Button>
        </Link>
      </div>

      <ol className="grid md:grid-cols-2 gap-4">
        {lessons.map((lesson) => {
          const s = lessonScore(progress.assessmentScores, lesson.quiz.map((q) => q.id));
          const done = progress.completedLessons.includes(lesson.id);
          return (
            <li key={lesson.id}>
              <Link
                to={`/learn/${lesson.id}`}
                className="block h-full rounded-lg border bg-card p-5 hover:border-primary/60 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-semibold text-lg">{lesson.title}</h2>
                  {done && <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" aria-label="Completed" />}
                </div>
                <p className="text-sm text-muted-foreground mt-2">{lesson.goal}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {lesson.minutes} min
                  </span>
                  <span>
                    Questions: {s.correct}/{s.total} correct
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
