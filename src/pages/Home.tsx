import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, Eye, FlaskConical, GitCompare, GraduationCap, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store';
import { lessons, allQuestions } from '@/data/lessons';
import { cases } from '@/data/casesData';

const steps = [
  { n: 1, title: 'Lessons', text: 'Eight short modules, each ending with explained questions.', to: '/learn', icon: BookOpen },
  { n: 2, title: 'Cases', text: 'Work through real decisions with feedback at every step.', to: '/cases', icon: Microscope },
  { n: 3, title: 'Mastery exam', text: `All ${allQuestions.length} questions, shuffled, scored by module.`, to: '/quiz', icon: GraduationCap },
];

const visuals = [
  { title: 'Diagnostic map', text: 'Route a low count to its cause, one question at a time.', hash: 'map' },
  { title: 'Mechanism explorer', text: 'Watch TTP, HUS, DIC, ITP and HIT unfold in a vessel.', hash: 'mechanisms' },
  { title: 'Smear lab', text: 'Name cells on six films and count schistocytes.', hash: 'smear' },
  { title: 'Lab fingerprints', text: 'Compare lab patterns, then name the unknown.', hash: 'fingerprints' },
  { title: 'Platelet timeline', text: 'Move the fall and watch the 4Ts change live.', hash: 'hit-timeline' },
  { title: 'DIC over time', text: 'See SIC turn positive a day before overt DIC.', hash: 'dic-timeline' },
];

const tools = [
  { title: 'Workup navigator', text: 'From a low count to the next test, with the rule shown.', to: '/workup', icon: FlaskConical },
  { title: 'Calculators', text: 'PLASMIC and French, ISTH DIC 2025 and SIC, 4Ts.', to: '/calculators', icon: Calculator },
  { title: 'Comparison table', text: 'TTP, HUS, DIC, ITP and HIT side by side.', to: '/compare', icon: GitCompare },
];

export function Home() {
  const { progress } = useAppStore();
  const answered = allQuestions.filter((q) => progress.assessmentScores[`q:${q.id}`] !== undefined).length;
  const correct = allQuestions.filter((q) => progress.assessmentScores[`q:${q.id}`] === 1).length;
  const nextLesson = lessons.find((l) => !progress.completedLessons.includes(l.id));

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold">Low platelets, clearly reasoned</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          TTP, HUS, DIC, ITP and HIT, taught from current ISTH, ASH, KDIGO and Surviving Sepsis guidance. Learn the
          pattern, practise the decision, then test yourself until you get it right.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to={nextLesson ? `/learn/${nextLesson.id}` : '/quiz'}>
            <Button size="lg">
              {progress.completedLessons.length === 0 ? 'Start the first lesson' : nextLesson ? `Continue: ${nextLesson.title}` : 'Take the mastery exam'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link to="/workup">
            <Button size="lg" variant="outline">
              Open the workup navigator
            </Button>
          </Link>
        </div>
      </section>

      {(progress.completedLessons.length > 0 || answered > 0) && (
        <section className="grid grid-cols-3 gap-3">
          {[
            [`${progress.completedLessons.filter((id) => lessons.some((l) => l.id === id)).length}/${lessons.length}`, 'Lessons done'],
            [`${progress.completedCases.filter((id) => cases.some((c) => c.id === id)).length}/${cases.length}`, 'Cases done'],
            [answered ? `${Math.round((correct / answered) * 100)}%` : '–', `Correct of ${answered} answered`],
          ].map(([v, l]) => (
            <div key={l} className="rounded-lg border bg-card p-4 text-center">
              <div className="text-2xl font-bold tabular-nums">{v}</div>
              <div className="text-xs text-muted-foreground">{l}</div>
            </div>
          ))}
        </section>
      )}

      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" /> See it first
          </h2>
          <Link to="/visual" className="text-sm text-primary hover:underline">
            Open the visual lab
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {visuals.map((v) => (
            <Link
              key={v.hash}
              to={`/visual#${v.hash}`}
              className="rounded-lg border-2 border-primary/20 bg-card p-4 hover:border-primary transition-colors group"
            >
              <p className="font-semibold group-hover:text-primary">{v.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{v.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Learning path</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {steps.map((s) => (
            <Link key={s.to} to={s.to} className="rounded-lg border bg-card p-5 hover:border-primary transition-colors group">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {s.n}
                </span>
                <s.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="font-semibold mt-3 group-hover:text-primary">{s.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Bedside tools</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {tools.map((t) => (
            <Link key={t.to} to={t.to} className="rounded-lg border bg-card p-5 hover:border-primary transition-colors group">
              <t.icon className="h-6 w-6 text-primary" />
              <p className="font-semibold mt-3 group-hover:text-primary">{t.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{t.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-muted/30 p-5 space-y-2">
        <h2 className="font-semibold">Five rules that prevent most errors</h2>
        <ol className="list-decimal pl-5 text-sm space-y-1">
          <li>Look at the smear yourself: clumping, schistocytes, blasts.</li>
          <li>DAT-negative hemolysis with schistocytes and low platelets is TTP until ADAMTS13 says otherwise.</li>
          <li>Send ADAMTS13 before the first plasma, and do not give platelets in TTP unless bleeding.</li>
          <li>Treat the cause of DIC; transfuse for bleeding or procedures, not for numbers.</li>
          <li>Intermediate or high 4Ts: stop every heparin and start a non-heparin anticoagulant.</li>
        </ol>
      </section>
    </div>
  );
}
