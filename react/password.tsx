// Password field done right, from kindofui: https://kindofui.suryapratik.dev/patterns/password
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './password.css';

export type PasswordRule = { text: string; test: (password: string) => boolean };

const TEXTS = { show: 'Show password', met: 'done' };

export type PasswordFieldProps = Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'children'> & {
  label: ReactNode;
  /** Each rule stands above the field and gets a mark when the password meets it. */
  rules?: readonly PasswordRule[];
  /** Leave it out, and the component keeps the text itself. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (password: string) => void;
  /** What is wrong, for example "Check the rules above". */
  error?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Paste and password managers work. Use autoComplete="current-password" for a sign-in form. */
export function PasswordField({ label, rules = [], value, defaultValue = '', onValueChange, error, texts, id, onChange, autoComplete = 'new-password', className = '', ...rest }: PasswordFieldProps) {
  const t = { ...TEXTS, ...texts };
  const own = useId();
  const field = id ?? own;
  const [kept, setKept] = useState(defaultValue);
  const [shown, setShown] = useState(false);
  const text = value ?? kept;

  return (
    <div className={`kui-password ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      {rules.length > 0 && (
        <ul id={`${field}-r`}>
          {rules.map(r => { const ok = r.test(text); return <li key={r.text} className={ok ? 'ok' : undefined}>{r.text}{ok && <span className="sr">, {t.met}</span>}</li>; })}
        </ul>
      )}
      <div className="row">
        <input {...rest} id={field} type={shown ? 'text' : 'password'} value={text} autoComplete={autoComplete} autoCapitalize="none" spellCheck={false}
          aria-invalid={error ? true : undefined} aria-describedby={[rules.length > 0 && `${field}-r`, error && `${field}-e`].filter(Boolean).join(' ') || undefined}
          onChange={e => { onChange?.(e); if (value === undefined) setKept(e.target.value); onValueChange?.(e.target.value); }} />
        <button type="button" className="eye" aria-label={t.show} aria-pressed={shown} aria-controls={field} onClick={() => setShown(!shown)}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" /><circle cx="8" cy="8" r="2" />{shown && <path d="m2.5 13.5 11-11" />}</svg>
        </button>
      </div>
      <p className="err" role="alert" id={`${field}-e`}>{error}</p>
    </div>
  );
}
