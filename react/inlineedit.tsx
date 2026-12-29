// Inline edit, from kindofui: https://kindofui.suryapratik.dev/patterns/inlineedit
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, FormEvent, MouseEvent } from 'react';
import './inlineedit.css';

const TEXTS = {
  edit: 'Edit', editLabel: (label: string) => `Edit ${label.toLowerCase()}`, save: 'Save', cancel: 'Cancel', none: 'Empty',
  empty: (label: string) => `Enter a ${label.toLowerCase()}, or press Cancel.`, saved: (label: string) => `${label} saved.`, same: 'Nothing changed.'
};

export type EditableRow = { id: string; label: string; value: string; /** This value can be empty. */ optional?: boolean };
export type EditableFieldsProps = Omit<ComponentProps<'div'>, 'children'> & {
  rows: readonly EditableRow[];
  /** Keep the new value in your list here. When the value is wrong, give back a sentence that says why. Then the field stays open. */
  onSave: (id: string, value: string) => string | void;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

function Row({ row, t, onSave, say }: { row: EditableRow; t: typeof TEXTS; onSave: EditableFieldsProps['onSave']; say: (words: string) => void }) {
  const id = useId(), [text, setText] = useState<string>(), [error, setError] = useState(''), editing = text !== undefined;
  const input = useRef<HTMLInputElement>(null), edit = useRef<HTMLButtonElement>(null), was = useRef(false);

  useEffect(() => {
    if (editing) input.current?.select();
    else if (was.current) edit.current?.focus();
    was.current = editing;
  }, [editing]);

  const end = (words: string) => { setText(undefined); setError(''); say(words); };
  const save = (e: FormEvent) => {
    e.preventDefault();
    const next = (text ?? '').trim(), wrong = !next && !row.optional ? t.empty(row.label) : next === row.value ? '' : onSave(row.id, next);
    if (wrong) { setError(wrong); input.current?.focus(); } else end(next === row.value ? t.same : t.saved(row.label));
  };

  const second = (e: MouseEvent) => { if (e.detail > 1 && (e.target as Element).matches('button')) { e.preventDefault(); e.stopPropagation(); } };

  return (
    <div className="rw">
      <span className="k" id={id}>{row.label}</span>
      <span className="v" hidden={editing}>{row.value || <i>{t.none}</i>}</span><button type="button" className="ed" ref={edit} hidden={editing} aria-label={t.editLabel(row.label)} onClick={() => { setText(row.value); say(''); }}>{t.edit}</button>
      {/* A button of the field comes to the place of the Edit button, so the second press of a double press does nothing. */}
      {editing && <form className="fm" noValidate onSubmit={save} onMouseDown={second} onClickCapture={second} onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(t.same); } }}>
        <input ref={input} aria-labelledby={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : undefined} autoComplete="off" value={text} onChange={e => setText(e.target.value)} />
        <button>{t.save}</button><button type="button" onClick={() => end(t.same)}>{t.cancel}</button>
        <p className="er" id={`${id}-e`} role="alert">{error}</p>
      </form>}
    </div>
  );
}

/** Each value turns into a field when people press Edit. Enter and Save keep the new text. Escape and Cancel bring back the old one. */
export function EditableFields({ rows, onSave, texts, className = '', ...rest }: EditableFieldsProps) {
  const t = { ...TEXTS, ...texts }, [said, setSaid] = useState('');

  return (
    <div {...rest} className={`kui-inlineedit ${className}`.trim()}>
      {rows.map(r => <Row key={r.id} row={r} t={t} onSave={onSave} say={setSaid} />)}
      <p className="st" role="status">{said}</p>
    </div>
  );
}
