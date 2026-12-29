// Timeline, from kindofui: https://kindofui.suryapratik.dev/patterns/timeline
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './timeline.css';

export type TimelineStep = { title: ReactNode; detail?: ReactNode };

export type TimelineProps = Omit<ComponentProps<'div'>, 'children'> & {
  steps: readonly TimelineStep[];
  /** The number of the step that runs now, counted from 0. The steps before it are done. */
  current: number;
  /** What a screen reader says for a step that is done. The eye sees a green dot. */
  doneLabel?: string;
  /** The same for the step that runs now. */
  nowLabel?: string;
};

/** The steps of one thing in time, from top to bottom. */
export function Timeline({ steps, current, doneLabel = 'Done', nowLabel = 'Now', className = '', ...rest }: TimelineProps) {
  return (
    <div {...rest} className={`kui-timeline ${className}`.trim()}>
      <ol>
        {steps.map((s, i) => (
          <li key={i} className={i < current ? 'done' : i === current ? 'cur' : undefined} aria-current={i === current ? 'step' : undefined}>
            <b>{s.title}{i <= current && <em className="sr">, {i < current ? doneLabel : nowLabel}</em>}</b>
            {s.detail && <span>{s.detail}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
