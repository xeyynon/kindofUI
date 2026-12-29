// Stepper / wizard, from kindofui: https://kindofui.suryapratik.dev/patterns/stepper
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './stepper.css';

export type Step = {
  id: string;
  label: ReactNode;
  content: ReactNode;
  /** The word on the button that leaves this step, for example "Place order". */
  next?: string;
};

const TEXTS = { back: 'Back', next: 'Next', step: (n: number, all: number) => `Step ${n} of ${all}` };

export type StepperProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the steps, for a screen reader. */
  label: string;
  steps: readonly Step[];
  /** The number of the open step. The first one is 0. Leave it out, and the component keeps it itself. */
  step?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  /** Runs before the next step opens. Return false when an answer is missing, and say so in the step. */
  canLeave?: (step: number) => boolean;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** The last step has no Next button: say there what happens now. */
export function Stepper({ label, steps, step, defaultStep = 0, onStepChange, canLeave, texts, className = '', ...rest }: StepperProps) {
  const t = { ...TEXTS, ...texts };
  const [own, setOwn] = useState(defaultStep);
  const now = Math.max(0, Math.min(steps.length - 1, step ?? own));
  const pane = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // The focus goes to the content of the new step, so a screen reader reads it.
  useEffect(() => {
    if (moved.current) pane.current?.focus({ preventScroll: true });
    moved.current = false;
  }, [now]);

  const go = (next: number) => {
    if (next > now && canLeave?.(now) === false) return;
    moved.current = true;
    if (step === undefined) setOwn(next);
    onStepChange?.(next);
  };
  const open = steps[now];

  return (
    <div {...rest} className={`kui-stepper ${className}`.trim()}>
      <ol aria-label={label}>
        {steps.map((s, i) => <li key={s.id} className={i < now ? 'done' : i === now ? 'cur' : undefined} aria-current={i === now ? 'step' : undefined}><i>{i < now ? '✓' : i + 1}</i>{s.label}</li>)}
      </ol>
      <div ref={pane} className="pane" role="group" aria-label={t.step(now + 1, steps.length)} tabIndex={-1}>{open?.content}</div>
      {/* A quick double press must not jump over a step. */}
      <div className="acts">
        {now > 0 ? <button type="button" onClick={e => { if (e.detail < 2) go(now - 1); }}>{t.back}</button> : <span />}
        {now < steps.length - 1 && <button type="button" className="pri" onClick={e => { if (e.detail < 2) go(now + 1); }}>{open?.next ?? t.next}</button>}
      </div>
    </div>
  );
}
