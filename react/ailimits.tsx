// Limits and AI errors, from kindofui: https://kindofui.suryapratik.dev/patterns/ailimits
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './ailimits.css';

/** Give back false when the message did not go. Then the text stays in the field. */
type Send = (text: string) => boolean | void | Promise<boolean | void>;

export type LimitedComposerProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  /** The name of the field, for a screen reader. */
  label: string;
  sendLabel?: string;
  onSend: Send;
  defaultValue?: string;
  /** For example "3 of 20 messages left today". Show it before they run out. */
  left: ReactNode;
  /** No messages left, or the answer failed. Say what people can do now. Each action gets the text in the field. */
  problem?: { text: string; actions: readonly { label: string; onClick: Send }[] };
  /** What a screen reader says, for example the new answer. */
  announce?: string;
  /** The chat. It makes room for a problem. */
  children?: ReactNode;
};

/** A field that says how many messages are left. The text that people typed always stays until it went out. */
export function LimitedComposer({ label, sendLabel = 'Send', onSend, defaultValue = '', left, problem, announce = '', children, className = '', ...rest }: LimitedComposerProps) {
  const [text, setText] = useState(defaultValue);
  const field = useRef<HTMLInputElement>(null), running = useRef(false), was = useRef(!!problem);
  const stuck = !!problem;

  // The buttons of the problem are gone, so the focus goes back to the field.
  useEffect(() => {
    if (was.current && !stuck) field.current?.focus({ preventScroll: true });
    was.current = stuck;
  }, [stuck]);

  const run = async (send: Send) => {
    const words = text.trim();
    if (!words || running.current) return;
    running.current = true;
    try { if (await send(words) !== false) setText(now => now.trim() === words ? '' : now); } finally { running.current = false; }
  };

  return (
    <div {...rest} className={`kui-ailimits ${className}`.trim()}>
      {problem ? (
        <div className="er"><p>{problem.text}</p><div className="row">{problem.actions.map((a, i) => <button key={a.label} type="button" className={i ? 'b' : 'b p'} onClick={() => void run(a.onClick)}>{a.label}</button>)}</div></div>
      ) : <div className="lg">{children}</div>}
      <form onSubmit={e => { e.preventDefault(); void run(onSend); }}>
        <input ref={field} aria-label={label} autoComplete="off" value={text} onChange={e => setText(e.target.value)} />
        <button className="b p">{sendLabel}</button>
      </form>
      <p className="lf">{left}</p>
      <p className="vh" role="status">{problem?.text ?? announce}</p>
    </div>
  );
}
