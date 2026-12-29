// Background task that reports back, from kindofui: https://kindofui.suryapratik.dev/patterns/aibackground
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aibackground.css';

const TEXTS = { start: 'Start', stop: 'Stop', open: 'Open', back: 'Back to the chat' };

export type BackgroundTaskProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** new: not started. running: it works. asking: it waits for an answer. ready: the report can be opened. */
  state: 'new' | 'running' | 'asking' | 'ready';
  /** The state in words, for example "Reading shop 2 of 6". */
  line: ReactNode;
  onStart: () => void;
  onStop: () => void;
  /** What the person can answer when the task asks. The first one is the main button. */
  answers?: readonly { label: string; onChoose: () => void }[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportTitle: ReactNode;
  report: ReactNode;
  /** What a screen reader says: that it started, that it asks, that it is ready. Not each step. */
  announce?: string;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
  /** The chat that goes on. */
  children: ReactNode;
};

/** One line for a long task of the assistant, above a chat that goes on. */
export function BackgroundTask({ title, state, line, onStart, onStop, answers = [], open, onOpenChange, reportTitle, report, announce = '', texts, children, className = '', ...rest }: BackgroundTaskProps) {
  const t = { ...TEXTS, ...texts };
  const main = useRef<HTMLButtonElement>(null), head = useRef<HTMLElement>(null), next = useRef('');
  const shown = open && state === 'ready';

  // After an answer the main button is there again. After Open the focus goes to the title of the report.
  useEffect(() => {
    if (next.current === 'main' && main.current) { main.current.focus({ preventScroll: true }); next.current = ''; }
    if (next.current === 'head' && shown) { head.current?.focus({ preventScroll: true }); next.current = ''; }
  });

  return (
    <div {...rest} className={`kui-aibackground ${className}`.trim()}>
      <div className="jb">
        <span><b>{title}</b><span className={state === 'asking' ? 'sm jl err' : 'sm jl'}>{line}</span></span>
        {state !== 'asking' && <button ref={main} type="button" className={state === 'new' || (state === 'ready' && !shown) ? 'b p' : 'b'} onClick={e => { if (e.detail > 1) return; if (state === 'new') onStart(); else if (state === 'running') onStop(); else { if (!shown) next.current = 'head'; onOpenChange(!shown); } }}>{state === 'new' ? t.start : state === 'running' ? t.stop : shown ? t.back : t.open}</button>}
      </div>
      {state === 'asking' && <div className="ask">{answers.map((a, i) => <button key={a.label} type="button" className={i ? 'b' : 'b p'} onClick={() => { next.current = 'main'; a.onChoose(); }}>{a.label}</button>)}</div>}
      {shown ? <div className="rp"><b ref={head} className="t" tabIndex={-1}>{reportTitle}</b><p className="an">{report}</p></div> : children}
      <p className="vh" role="status">{announce}</p>
    </div>
  );
}
