// Thinking and steps shown, from kindofui: https://kindofui.suryapratik.dev/patterns/aisteps
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aisteps.css';

export type AiStep = {
  id: string | number;
  text: ReactNode;
  /** What the step found, for example "6 rides". Leave it out while the step runs. */
  result?: ReactNode;
  failed?: boolean;
};

export type AiStepsProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The steps so far. Add each step when it starts. */
  steps: readonly AiStep[];
  /** What happens now, for example "Reading the travel policy". When the work ends: what was done, for example "Checked 3 things in 4 seconds". */
  line: string;
  /** What a screen reader says. Leave it out, and it says the line. */
  announce?: string;
  /** Shows the list. Leave it out, and the component opens and closes itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The answer. It stands under the steps. */
  children?: ReactNode;
  /** A step failed, so the answer says what is missing. */
  failed?: boolean;
};

/** One line says what the assistant does now. The steps stay in a list that people can open and close. */
export function AiSteps({ steps, line, announce, open, defaultOpen = false, onOpenChange, children, failed = false, className = '', ...rest }: AiStepsProps) {
  const listId = useId();
  const [own, setOwn] = useState(defaultOpen);
  const now = open ?? own;

  const turn = () => {
    if (open === undefined) setOwn(!now);
    onOpenChange?.(!now);
  };

  return (
    <div {...rest} className={`kui-aisteps ${className}`.trim()}>
      <button type="button" className="tg" aria-expanded={now} aria-controls={now ? listId : undefined} onClick={turn}>
        <span>{line}</span>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      {now && <ol id={listId}>{steps.map(s => <li key={s.id}><span>{s.text}</span>{s.result && <em className={s.failed ? 'err' : undefined}>{s.result}</em>}</li>)}</ol>}
      {children && <p className={failed ? 'tx err' : 'tx'}>{children}</p>}
      <p className="vh" role="status">{announce ?? line}</p>
    </div>
  );
}
