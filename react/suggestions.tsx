// Suggested prompts, from kindofui: https://kindofui.suryapratik.dev/patterns/suggestions
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './suggestions.css';

const TEXTS = { field: 'Message', send: 'Send', all: 'Show all ideas' };

export type StarterPromptsProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** What the assistant can do. A press puts the words in the field. */
  prompts: readonly string[];
  onSend: (text: string) => void;
  /** The assistant cannot do what somebody asked. Say why, and offer the nearest thing. */
  refusal?: { text: ReactNode; offer: ReactNode; /** The word on the button. */ label: string; /** The words that go into the field. */ prompt: string };
  /** Runs when somebody took the offer, or went back to the ideas. Take the refusal away. */
  onRefusalClose?: () => void;
  /** Says what happened, for example that the message is on its way. */
  message?: string;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Starter cards for an empty chat. */
export function StarterPrompts({ title, prompts, onSend, refusal, onRefusalClose, message = '', texts, className = '', ...rest }: StarterPromptsProps) {
  const t = { ...TEXTS, ...texts };
  const [text, setText] = useState('');
  const [filled, setFilled] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const fill = (words: string) => { setText(words); setFilled(true); field.current?.focus({ preventScroll: true }); };

  return (
    <div {...rest} className={`kui-suggestions ${className}`.trim()}>
      <b>{title}</b>
      {refusal ? (
        <div className="no">
          <p>{refusal.text}</p><p>{refusal.offer}</p>
          <div className="row">
            <button type="button" className="b p" onClick={() => { fill(refusal.prompt); onRefusalClose?.(); }}>{refusal.label}</button>
            <button type="button" className="b" onClick={() => { field.current?.focus({ preventScroll: true }); onRefusalClose?.(); }}>{t.all}</button>
          </div>
        </div>
      ) : <div className="gr2">{prompts.map(p => <button key={p} type="button" onClick={() => fill(p)}>{p}</button>)}</div>}
      <form className={filled ? 'inp fl' : 'inp'} onSubmit={e => { e.preventDefault(); if (!text.trim()) return; onSend(text.trim()); setText(''); setFilled(false); }}>
        <input ref={field} placeholder={t.field} aria-label={t.field} autoComplete="off" value={text} onChange={e => setText(e.target.value)} onBlur={() => setFilled(false)} />
        <button aria-label={t.send}><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg></button>
      </form>
      <p className="st" role="status">{message}</p>
    </div>
  );
}
