// Document beside the chat, from kindofui: https://kindofui.suryapratik.dev/patterns/sidedoc
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './sidedoc.css';

type Action = { label: string; onClick: () => void };

export type SideDocumentProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  /** The text. People type in it, and the assistant changes it too. */
  text: string;
  onTextChange: (text: string) => void;
  /** What the assistant changed, for example "I removed one sentence." */
  message: string;
  /** Things to ask the assistant for. */
  actions: readonly Action[];
  undoLabel?: string;
  /** Takes back the last change of the assistant. Leave it out when there is nothing to take back. */
  onUndo?: () => void;
  /** The assistant changed words that a person wrote. Say it, and let the person choose. */
  problem?: { text: string; choices: readonly Action[] };
  /** The chat, above the message. */
  children?: ReactNode;
};

/** A document next to the chat. */
export function SideDocument({ title, text, onTextChange, message, actions, undoLabel = 'Undo', onUndo, problem, children, className = '', ...rest }: SideDocumentProps) {
  const id = useId();
  const field = useRef<HTMLTextAreaElement>(null), move = useRef(false);

  // The button that somebody pressed is off or gone, so the focus goes to the document.
  useEffect(() => {
    const now = document.activeElement;
    if (move.current && (now === document.body || now instanceof HTMLButtonElement && now.disabled)) field.current?.focus({ preventScroll: true });
    move.current = false;
  });
  const run = (act: () => void) => { move.current = true; act(); };

  return (
    <div {...rest} className={`kui-sidedoc ${problem ? 'ask' : ''} ${className}`.trim()}>
      <div className="ch">
        {children}
        <p role="status">{message}</p>
        {!problem && actions.map(a => <button key={a.label} type="button" className="b" onClick={() => run(a.onClick)}>{a.label}</button>)}
      </div>
      <div className="do">
        <div className="hd"><label htmlFor={id}>{title}</label><button type="button" className="b" disabled={!onUndo} onClick={() => onUndo && run(onUndo)}>{undoLabel}</button></div>
        <textarea ref={field} id={id} spellCheck={false} value={text} onChange={e => onTextChange(e.target.value)} />
      </div>
      {problem && <div className="er" role="alert"><p>{problem.text}</p><div className="row">{problem.choices.map((c, i) => <button key={c.label} type="button" className={i ? 'b' : 'b p'} onClick={() => run(c.onClick)}>{c.label}</button>)}</div></div>}
    </div>
  );
}
