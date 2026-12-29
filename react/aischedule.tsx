// Scheduled task for the AI, from kindofui: https://kindofui.suryapratik.dev/patterns/aischedule
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aischedule.css';

export type TaskRun = { id: string | number; when: string; /** The result in a few words, or that it did not run. */ result: ReactNode; failed?: boolean };

const TEXTS = { every: 'Every', at: 'at', pause: 'Pause', resume: 'Resume', run: 'Run now', catchUp: 'Run it now', skip: 'Leave it out' };

export type ScheduledTaskProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** The task in the words of the person. */
  task: ReactNode;
  days: readonly string[];
  times: readonly string[];
  day: string;
  time: string;
  onSchedule: (day: string, time: string) => void;
  /** The next run, with the date. */
  next: ReactNode;
  /** The past runs, newest first. */
  runs: readonly TaskRun[];
  paused: boolean;
  onPaused: (paused: boolean) => void;
  onRun: () => void;
  /** A run did not happen, and the person did not answer yet. */
  missed?: boolean;
  onSkip?: () => void;
  message?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A task that the assistant does again at a set time, with its next run and its past runs. */
export function ScheduledTask({ title, task, days, times, day, time, onSchedule, next, runs, paused, onPaused, onRun, missed = false, onSkip, message, texts, className = '', ...rest }: ScheduledTaskProps) {
  const t = { ...TEXTS, ...texts };
  const run = useRef<HTMLButtonElement>(null);

  return (
    <div {...rest} className={`kui-aischedule ${className}`.trim()}>
      <div className="hd"><b>{title}</b><button type="button" className="b" onClick={e => { if (e.detail < 2) onPaused(!paused); }}>{paused ? t.resume : t.pause}</button></div>
      <p className="tk">{task}</p>
      <div className="we">
        <label>{t.every} <select value={day} onChange={e => onSchedule(e.target.value, time)}>{days.map(d => <option key={d}>{d}</option>)}</select></label>
        <label>{t.at} <select value={time} onChange={e => onSchedule(day, e.target.value)}>{times.map(h => <option key={h}>{h}</option>)}</select></label>
      </div>
      <p className="nx">{next}</p>
      <ul>{runs.map(r => <li key={r.id}><span>{r.when}</span><span className={r.failed ? 'err' : undefined}>{r.result}</span></li>)}</ul>
      <p className={missed ? 'st err' : 'st'} role="status">{message}</p>
      <div className="row">
        <button ref={run} type="button" className={missed ? 'b p' : 'b'} onClick={e => { if (e.detail < 2) onRun(); }}>{missed ? t.catchUp : t.run}</button>
        {missed && <button type="button" className="b" onClick={() => { onSkip?.(); run.current?.focus({ preventScroll: true }); }}>{t.skip}</button>}
      </div>
    </div>
  );
}
