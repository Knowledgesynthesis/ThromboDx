import { useEffect, useState } from 'react';
import { useAppStore } from '@/store';

/** True when the learner or the system asked for less motion. */
export function useReducedMotion() {
  const setting = useAppStore((s) => s.settings.reducedMotion);
  const [system, setSystem] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const on = () => setSystem(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return setting || system;
}

/** Auto-advances steps while playing. */
export function useAutoplay(total: number, ms = 5000) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (step >= total - 1) setPlaying(false);
      else setStep(step + 1);
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, step, total, ms]);
  const go = (n: number) => {
    setStep(Math.max(0, Math.min(total - 1, n)));
  };
  return { step, setStep: go, playing, setPlaying, reset: () => (setStep(0), setPlaying(false)) };
}

export type Dir = 'up2' | 'up' | 'normal' | 'down' | 'down2' | 'var' | 'pos' | 'neg' | 'na';

export const dirGlyph: Record<Dir, string> = {
  up2: '↑↑',
  up: '↑',
  normal: '–',
  down: '↓',
  down2: '↓↓',
  var: '±',
  pos: '+',
  neg: '0',
  na: '·',
};

export const dirWords: Record<Dir, string> = {
  up2: 'very high',
  up: 'high',
  normal: 'normal',
  down: 'low',
  down2: 'very low',
  var: 'variable',
  pos: 'present',
  neg: 'absent',
  na: 'not relevant',
};

export const dirClass: Record<Dir, string> = {
  up2: 'bg-red-600 text-white',
  up: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  normal: 'bg-muted text-muted-foreground',
  down: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200',
  down2: 'bg-blue-600 text-white',
  var: 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200',
  pos: 'bg-purple-600 text-white',
  neg: 'bg-muted text-muted-foreground',
  na: 'bg-transparent text-muted-foreground',
};

