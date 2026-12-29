// Form layout, from kindofui: https://kindofui.suryapratik.dev/patterns/formlayout
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { FormEvent, HTMLInputAutoCompleteAttribute, HTMLInputTypeAttribute, ReactNode } from 'react';
import './formlayout.css';

export type LayoutField = {
  name: string;
  label: ReactNode;
  defaultValue?: string;
  type?: HTMLInputTypeAttribute;
  inputMode?: 'text' | 'numeric' | 'decimal' | 'tel' | 'email' | 'url';
  autoComplete?: HTMLInputAutoCompleteAttribute;
  /** The width in pixels. It shows how long the answer is. Leave it out for the full width. */
  width?: number;
  /** Says how to fix the answer. Return nothing when it is fine. */
  check?: (text: string) => string | undefined;
};

const TEXTS = { toFix: (n: number) => n === 1 ? '1 answer to fix' : `${n} answers to fix`, saving: 'Saving…', failed: 'Not saved. Try again.' };

export type FormLayoutProps = {
  /** Each group has a heading. Two fields in one list share a row: only do that when they are one answer, such as a PIN code and its town. */
  groups: readonly { title: ReactNode; fields: readonly (LayoutField | readonly LayoutField[])[] }[];
  submitLabel: ReactNode;
  /** Saves the answers. Return what to say after it, for example "Address saved." */
  onSubmit: (values: Record<string, string>) => string | Promise<string>;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
  className?: string;
};

/** One column, with the labels above the fields and the main button at the left edge. The first wrong field gets the focus. */
export function FormLayout({ groups, submitLabel, onSubmit, texts, className = '' }: FormLayoutProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const fields = groups.flatMap(g => g.fields.flatMap(f => f));
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map(f => [f.name, f.defaultValue ?? ''])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [said, setSaid] = useState('');
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const write = (f: LayoutField, text: string) => {
    setValues(all => ({ ...all, [f.name]: text }));
    setSaid('');
    if (errors[f.name]) setErrors(all => ({ ...all, [f.name]: f.check?.(text.trim()) ?? '' }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const found = Object.fromEntries(fields.map(f => [f.name, f.check?.((values[f.name] ?? '').trim()) ?? '']));
    const bad = fields.filter(f => found[f.name]);
    setErrors(found);
    if (bad[0]) {
      setSaid(t.toFix(bad.length));
      form.current?.querySelector<HTMLElement>(`[name="${CSS.escape(bad[0].name)}"]`)?.focus();
      return;
    }
    setBusy(true);
    setSaid(t.saving);
    try { setSaid(await onSubmit(values)); } catch { setSaid(t.failed); }
    setBusy(false);
  };

  const draw = (f: LayoutField) => {
    const own = `${id}-${f.name}`, error = errors[f.name];
    return (
      <div key={f.name} className="f" style={f.width ? { width: f.width } : { flex: 1 }}>
        <label htmlFor={own}>{f.label}</label>
        <input id={own} name={f.name} type={f.type} inputMode={f.inputMode} autoComplete={f.autoComplete} value={values[f.name] ?? ''} aria-invalid={error ? true : undefined} aria-describedby={error ? `${own}-e` : undefined} onChange={e => write(f, e.target.value)} />
        {error && <p id={`${own}-e`}>{error}</p>}
      </div>
    );
  };

  return (
    <div className={`kui-formlayout ${className}`.trim()}>
      <form ref={form} noValidate onSubmit={submit}>
        {groups.map((g, i) => (
          <fieldset key={i}>
            <legend>{g.title}</legend>
            {g.fields.map((f, k) => 'name' in f ? draw(f) : <div key={k} className="two">{f.map(draw)}</div>)}
          </fieldset>
        ))}
        <div className="ft"><button aria-busy={busy || undefined}>{submitLabel}</button><span className="st" role="status">{said}</span></div>
      </form>
    </div>
  );
}
