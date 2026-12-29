// Inline form validation, from kindofui: https://kindofui.suryapratik.dev/patterns/validation
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import './validation.css';

const TEXTS = { /** Above the list of mistakes. */ problem: 'There is a problem:', /** Hidden word before each mistake. */ error: 'Error:' };

export type FormField = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url';
  autoComplete?: string;
  defaultValue?: string;
  /** Says what is wrong. Return nothing when the text is fine. */
  check: (text: string) => string | undefined;
  /** What to say when the text is fine. */
  good?: (text: string) => string;
  /** 0 to 4. Shows as a bar under the field, for a password. */
  strength?: (text: string) => number;
};

export type ValidatedFormProps = {
  fields: readonly FormField[];
  submitLabel: ReactNode;
  /** Runs when every field is fine. */
  onSubmit: (values: Record<string, string>) => void;
  /** Shows under the button, for example "Account created." */
  message?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
  className?: string;
};

const colors = ['#dc2626', '#f97316', '#eab308', '#22c55e', '#16a34a'];

/**
 * No errors at the start. A field is checked when it loses the focus, and again while somebody types once it shows an error.
 * The button always works: it checks all fields and moves the focus to a list of the mistakes.
 */
export function ValidatedForm({ fields, submitLabel, onSubmit, message, texts, className = '' }: ValidatedFormProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map(f => [f.name, f.defaultValue ?? ''])));
  // A field that is not here yet was not checked. An empty text means that it is fine.
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [listed, setListed] = useState<readonly string[]>([]);
  const [tries, setTries] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => { if (tries) list.current?.focus(); }, [tries]);

  const check = (f: FormField, text: string) => setErrors(all => ({ ...all, [f.name]: f.check(text) ?? '' }));
  const mistakes = fields.filter(f => listed.includes(f.name) && errors[f.name]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = Object.fromEntries(fields.map(f => [f.name, f.check(values[f.name] ?? '') ?? '']));
    const bad = Object.keys(next).filter(n => next[n]);
    setErrors(next); setListed(bad);
    if (bad.length) setTries(tries + 1); else onSubmit(values);
  };

  return (
    <div className={`kui-validation ${className}`.trim()}>
      <form ref={form} noValidate onSubmit={submit}>
        {mistakes.length > 0 && (
          <div ref={list} className="sum" role="alert" tabIndex={-1}>
            <b>{t.problem}</b>
            <ul>
              {mistakes.map(f => <li key={f.name}><a href={`#${id}-${f.name}`} onClick={e => { e.preventDefault(); form.current?.querySelector<HTMLElement>(`[name="${CSS.escape(f.name)}"]`)?.focus(); }}>{f.label}</a></li>)}
            </ul>
          </div>
        )}
        {fields.map(f => {
          const field = `${id}-${f.name}`, text = values[f.name] ?? '', error = errors[f.name], look = error === undefined ? '' : error ? 'bad' : 'ok';
          const strong = f.strength ? Math.max(0, Math.min(4, f.strength(text))) : 0;
          return (
            <div key={f.name} className="fd">
              <label htmlFor={field}>{f.label}</label>
              <input id={field} name={f.name} type={f.type ?? 'text'} autoComplete={f.autoComplete} value={text} className={look || undefined} aria-invalid={error ? true : undefined} aria-describedby={`${field}-m`}
                onChange={e => { setValues({ ...values, [f.name]: e.target.value }); if (error) check(f, e.target.value); }} onBlur={() => check(f, text)} />
              {f.strength && <div className="mt" aria-hidden="true"><i style={{ width: `${strong * 25 || 6}%`, background: colors[strong] }} /></div>}
              <span className={`msg ${look}`.trim()} id={`${field}-m`}>{error ? <><span className="vh">{t.error} </span>{error}</> : look && f.good?.(text)}</span>
            </div>
          );
        })}
        <button type="submit">{submitLabel}</button>
        <span className="msg ok" role="status">{message}</span>
      </form>
    </div>
  );
}
