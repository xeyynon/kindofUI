// Hand over to a person, from kindofui: https://kindofui.suryapratik.dev/patterns/handover
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './handover.css';

const TEXTS = { gets: 'What the person gets', talk: 'Talk to a person', leave: 'Leave the line', email: 'Answer me by email' };

export type HandOverProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** offer: the assistant cannot help. waiting: in the line. closed: nobody is free now. done: a person has the chat, or the question. */
  state: 'offer' | 'waiting' | 'closed' | 'done';
  /** What goes to the person, for example the order and the number of messages. */
  gets: readonly ReactNode[];
  /** How long the line is, when the team is back, or who joined. */
  message?: string;
  onTalk: () => void;
  onLeave: () => void;
  /** For the time when nobody is free. */
  onEmail: () => void;
  /** What the assistant or the person says. */
  children: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Moves a chat from the assistant to a person. People see first what the person gets. */
export function HandOver({ state, gets, message = '', onTalk, onLeave, onEmail, children, texts, className = '', ...rest }: HandOverProps) {
  const t = { ...TEXTS, ...texts };
  const button = useRef<HTMLButtonElement>(null), said = useRef<HTMLParagraphElement>(null), had = useRef(false);

  // One button takes the place of the other. At the end there is none, so the focus goes to the message.
  useEffect(() => {
    if (had.current && document.activeElement === document.body) (button.current ?? said.current)?.focus({ preventScroll: true });
  }, [state]);
  const look = { ref: button, type: 'button', onFocus: () => { had.current = true; }, onBlur: () => { had.current = false; } } as const;

  return (
    <div {...rest} className={`kui-handover ${className}`.trim()}>
      <p className="an">{children}</p>
      {state !== 'done' && <div className="pn"><b>{t.gets}</b><ul>{gets.map((g, i) => <li key={i}>{g}</li>)}</ul></div>}
      <p ref={said} tabIndex={-1} className={state === 'closed' ? 'st err' : 'st'} role="status">{message}</p>
      <div className="row">
        {state === 'offer' && <button key="talk" {...look} className="b p" onClick={onTalk}>{t.talk}</button>}
        {state === 'closed' && <button key="email" {...look} className="b" onClick={onEmail}>{t.email}</button>}
        {state === 'waiting' && <button key="leave" {...look} className="b" onClick={e => { if (e.detail < 2) onLeave(); }}>{t.leave}</button>}
      </div>
    </div>
  );
}
