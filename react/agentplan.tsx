// Agent plan and progress, from kindofui: https://kindofui.suryapratik.dev/patterns/agentplan
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './agentplan.css';

export type PlanStep = { id: string | number; text: ReactNode; state: 'waiting' | 'working' | 'paused' | 'done' | 'failed' | 'skipped' };

const TEXTS = {
  waiting: 'Waiting', working: 'Working', paused: 'Paused', done: 'Done', failed: 'Failed', skipped: 'Skipped',
  start: 'Start', pause: 'Pause', go: 'Continue', retry: 'Try again', skip: 'Skip this step', undo: 'Undo',
  progress: 'Steps done', count: (n: number, all: number) => `${n} of ${all} done`
};
const LOOKS = { waiting: undefined, working: 'now', paused: undefined, done: 'ok', failed: 'err', skipped: undefined };

export type AgentPlanProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** All steps, before the work starts. Change the state of each one while you work. */
  steps: readonly PlanStep[];
  /** What happens now, or what went wrong. */
  message?: string;
  /** Start, and also Continue after a pause. */
  onStart: () => void;
  onPause: () => void;
  /** For a step that failed. */
  onRetry: () => void;
  onSkip: () => void;
  /** Leave it out when nothing can go back. */
  onUndo?: () => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** The plan of the assistant before it starts, and then the state of each step. */
export function AgentPlan({ title, steps, message = '', onStart, onPause, onRetry, onSkip, onUndo, texts, className = '', ...rest }: AgentPlanProps) {
  const t = { ...TEXTS, ...texts };
  const row = useRef<HTMLDivElement>(null), had = useRef(false);
  const has = (state: PlanStep['state']) => steps.some(s => s.state === state);
  const done = steps.filter(s => s.state === 'done').length;
  const phase = has('working') ? 'working' : has('failed') ? 'failed' : has('paused') ? 'paused' : !has('waiting') ? 'end' : done ? 'working' : 'start';

  // The buttons change with the state. When the focused one goes away, the focus goes to the first one.
  useEffect(() => {
    if (had.current && document.activeElement === document.body) row.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [phase]);

  return (
    <div {...rest} className={`kui-agentplan ${className}`.trim()}>
      <div className="hd"><b>{title}</b><span className="n">{t.count(done, steps.length)}</span></div>
      <progress max={steps.length} value={done} aria-label={t.progress} />
      <ol>{steps.map(s => <li key={s.id}><span>{s.text}</span><em className={LOOKS[s.state]}>{t[s.state]}</em></li>)}</ol>
      <p className="st" role="status">{message}</p>
      <div className="row" ref={row} onFocus={() => { had.current = true; }} onBlur={() => { had.current = false; }}>
        {phase === 'failed' ? <><button type="button" className="b p" onClick={onRetry}>{t.retry}</button><button type="button" className="b" onClick={onSkip}>{t.skip}</button></>
          : phase !== 'end' && <button type="button" className="b p" onClick={e => { if (e.detail < 2) (phase === 'working' ? onPause : onStart)(); }}>{phase === 'working' ? t.pause : phase === 'paused' ? t.go : t.start}</button>}
        {onUndo && (phase === 'failed' || phase === 'end' || phase === 'paused' && done > 0) && <button type="button" className="b" onClick={onUndo}>{t.undo}</button>}
      </div>
    </div>
  );
}
