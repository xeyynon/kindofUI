// Text input, from kindofui: https://kindofui.suryapratik.dev/patterns/textinput
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './textinput.css';

export type TextCheck =
  | { ok: true; message?: string }
  /** message shows after the person leaves the field. note is a quieter text that shows while they still type. */
  | { ok: false; message: string; note?: string };

export type TextInputProps = Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'prefix' | 'children'> & {
  label: ReactNode;
  /** Leave it out, and the component keeps the text itself. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (text: string) => void;
  /** Fixed text before the part that people type, for example "shops.example/". */
  prefix?: string;
  /** Help that always shows, for example why a field cannot change. */
  help?: ReactNode;
  /** Checks the text after a pause. It can ask your server: an answer for older text is dropped. */
  check?: (text: string, signal: AbortSignal) => TextCheck | Promise<TextCheck>;
  /** Milliseconds without a new letter before the check. */
  wait?: number;
  checkingText?: string;
};

export function TextInput({ label, value, defaultValue = '', onValueChange, prefix, help, check, wait = 500, checkingText = 'Checking…', id, onChange, onFocus, onBlur, className = '', ...rest }: TextInputProps) {
  const own = useId();
  const field = id ?? own;
  const [kept, setKept] = useState(defaultValue);
  const [touched, setTouched] = useState(false);
  const [inside, setInside] = useState(false);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<TextCheck & { text: string }>();
  const text = value ?? kept;
  const test = useRef(check);
  useEffect(() => { test.current = check; });

  const pause = inside ? wait : 0;   // no reason to wait after the person left the field
  useEffect(() => {
    if (!touched || !test.current || result?.text === text) return;
    const stop = new AbortController();
    const timer = setTimeout(async () => {
      const answer = test.current?.(text, stop.signal);
      if (!answer) return;
      if (answer instanceof Promise) setChecking(true);
      try {
        const r = await answer;
        if (!stop.signal.aborted) setResult({ ...r, text });
      } catch { /* no answer: say nothing about the text */ }
      if (!stop.signal.aborted) setChecking(false);
    }, pause);
    return () => { clearTimeout(timer); stop.abort(); setChecking(false); };
  }, [text, touched, pause, result]);

  const now = result?.text === text ? result : undefined;
  const bad = now?.ok === false && !inside;
  const message = checking ? checkingText : now?.ok === false && inside ? now.note ?? now.message : now?.message;
  const by = [prefix && `${field}-p`, help && `${field}-h`, check && `${field}-m`].filter(Boolean).join(' ');

  const input = (
    <input autoComplete="off" {...rest} id={field} value={text} aria-invalid={bad || undefined} aria-describedby={by || undefined}
      onChange={e => { onChange?.(e); setTouched(true); if (value === undefined) setKept(e.target.value); onValueChange?.(e.target.value); }}
      onFocus={e => { onFocus?.(e); setInside(true); }} onBlur={e => { onBlur?.(e); setInside(false); if (!rest.readOnly) setTouched(true); }} />
  );

  return (
    <div className={`kui-textinput ${bad ? 'bad' : now?.ok ? 'good' : ''} ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      {prefix ? <div className="w"><span id={`${field}-p`}>{prefix}</span>{input}</div> : input}
      {help && <p className="m" id={`${field}-h`}>{help}</p>}
      {check && <p className="m" id={`${field}-m`} role="status">{message}</p>}
    </div>
  );
}
