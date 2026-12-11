import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@/data/lessons';
import { cn } from '@/lib/utils';
import { RefList } from './RefList';

interface Props {
  question: QuizQuestion;
  index?: number;
  onAnswered?: (correct: boolean) => void;
}

export function QuestionCard({ question, index, onAnswered }: Props) {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;

  const choose = (i: number) => {
    if (answered) return;
    setChosen(i);
    onAnswered?.(Boolean(question.options[i].correct));
  };

  return (
    <div className="rounded-lg border bg-card p-4 sm:p-5 space-y-4">
      <p className="font-medium leading-relaxed">
        {index !== undefined && <span className="text-muted-foreground mr-2">Q{index + 1}.</span>}
        {question.stem}
      </p>
      <div className="space-y-2" role="radiogroup" aria-label="Answer options">
        {question.options.map((opt, i) => {
          const isChosen = chosen === i;
          const showCorrect = answered && opt.correct;
          const showWrong = answered && isChosen && !opt.correct;
          return (
            <div key={i}>
              <button
                type="button"
                role="radio"
                aria-checked={isChosen}
                disabled={answered}
                onClick={() => choose(i)}
                className={cn(
                  'w-full text-left rounded-md border px-3 py-2.5 text-sm transition-colors',
                  !answered && 'hover:bg-accent hover:border-primary/50',
                  showCorrect && 'border-green-600 bg-green-50 dark:bg-green-900/20',
                  showWrong && 'border-red-600 bg-red-50 dark:bg-red-900/20',
                  answered && !showCorrect && !showWrong && 'opacity-80'
                )}
              >
                <span className="flex items-start gap-2">
                  <span className="font-semibold text-muted-foreground">{String.fromCharCode(65 + i)}.</span>
                  <span className="flex-1">{opt.text}</span>
                  {showCorrect && <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" aria-label="Correct answer" />}
                  {showWrong && <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" aria-label="Your answer, incorrect" />}
                </span>
              </button>
              {answered && (
                <p
                  className={cn(
                    'mt-1 ml-6 text-sm',
                    opt.correct ? 'text-green-700 dark:text-green-400' : 'text-muted-foreground'
                  )}
                >
                  {opt.why}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {answered && (
        <div className="flex flex-col gap-2 border-t pt-3">
          <p className={cn('text-sm font-semibold', question.options[chosen].correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400')}>
            {question.options[chosen].correct ? 'Correct.' : 'Not quite. The explanation for each option is shown above.'}
          </p>
          {question.refs && question.refs.length > 0 && <RefList ids={question.refs} compact />}
        </div>
      )}
    </div>
  );
}
