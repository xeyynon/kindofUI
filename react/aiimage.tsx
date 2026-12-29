// Change one part of a picture, from kindofui: https://kindofui.suryapratik.dev/patterns/aiimage
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aiimage.css';

const TEXTS = { parts: 'Part to change', ask: 'What must change?', change: 'Change this part', undo: 'Undo', back: 'Go back' };

export type PictureEditProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The picture, with words that describe it now. Show there which part is marked. */
  children: ReactNode;
  parts: readonly { id: string; label: string }[];
  part: string;
  onPartChange: (id: string) => void;
  /** What the person wants to change in this part. */
  request: string;
  onRequestChange: (text: string) => void;
  onEdit: () => void;
  canUndo: boolean;
  onUndo: () => void;
  /** Another part changed too. The label says what the repair does, for example "Put the date back". */
  problem?: { label: string; onRepair: () => void };
  /** What changed, and what did not. */
  message?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Changes one part of a picture that the assistant made. */
export function PictureEdit({ children, parts, part, onPartChange, request, onRequestChange, onEdit, canUndo, onUndo, problem, message, texts, className = '', ...rest }: PictureEditProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const then = (f: () => void) => { f(); field.current?.focus({ preventScroll: true }); };

  return (
    <div {...rest} className={`kui-aiimage ${className}`.trim()}>
      <div className="im">
        {children}
        <div className="ct">
          <div className="pt" role="group" aria-label={t.parts}>{parts.map(p => <button key={p.id} type="button" className="b" aria-pressed={p.id === part} onClick={() => onPartChange(p.id)}>{p.label}</button>)}</div>
          <label htmlFor={id}>{t.ask}</label>
          <input ref={field} id={id} autoComplete="off" value={request} onChange={e => onRequestChange(e.target.value)} />
          {!problem && <button type="button" className="b p" disabled={!request.trim()} onClick={e => { if (e.detail < 2) onEdit(); }}>{t.change}</button>}
          {!problem && canUndo && <button type="button" className="b" onClick={() => then(onUndo)}>{t.undo}</button>}
          <p className={problem ? 'st err' : 'st'} role="status">{message}</p>
          {problem && <div className="er"><button type="button" className="b p" onClick={() => then(problem.onRepair)}>{problem.label}</button><button type="button" className="b" onClick={() => then(onUndo)}>{t.back}</button></div>}
        </div>
      </div>
    </div>
  );
}
