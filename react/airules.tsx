// Custom instructions, from kindofui: https://kindofui.suryapratik.dev/patterns/airules
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './airules.css';

const TEXTS = { label: 'Your instructions for every chat', save: 'Save', use: 'Use them', mine: 'Use my rule here', keep: 'Keep the project rule' };

export type CustomInstructionsProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The saved text. */
  text: string;
  onSave: (text: string) => void;
  /** The switch. Off keeps the text. */
  used: boolean;
  onUsedChange: (used: boolean) => void;
  /** Which instructions the answer used, or which two do not agree. */
  note: ReactNode;
  /** Two instructions do not agree. Then the person chooses. */
  conflict?: boolean;
  onUseMine?: () => void;
  onKeepOther?: () => void;
  /** The question and the answer that shows what the instructions do. */
  children: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Instructions that a person writes once for every new answer. */
export function CustomInstructions({ text, onSave, used, onUsedChange, note, conflict = false, onUseMine, onKeepOther, children, texts, className = '', ...rest }: CustomInstructionsProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const [draft, setDraft] = useState(text);
  const [saved, setSaved] = useState(text);
  const save = useRef<HTMLButtonElement>(null);

  // The saved text changed from outside: show it.
  if (saved !== text) { setSaved(text); setDraft(text); }
  const choose = (f?: () => void) => { f?.(); save.current?.focus({ preventScroll: true }); };

  return (
    <div {...rest} className={`kui-airules ${className}`.trim()}>
      <label htmlFor={id}>{t.label}</label>
      <textarea id={id} value={draft} onChange={e => setDraft(e.target.value)} />
      <div className="hd"><button ref={save} type="button" className="b" onClick={() => onSave(draft)}>{t.save}</button><label className="use"><input type="checkbox" checked={used} onChange={e => onUsedChange(e.target.checked)} /> {t.use}</label></div>
      {children}
      <p className={conflict ? 'by err' : 'by'} role="status">{note}</p>
      {conflict && <div className="row"><button type="button" className="b p" onClick={() => choose(onUseMine)}>{t.mine}</button><button type="button" className="b" onClick={() => choose(onKeepOther)}>{t.keep}</button></div>}
    </div>
  );
}
