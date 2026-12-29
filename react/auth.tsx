// Login & OTP verification, from kindofui: https://kindofui.suryapratik.dev/patterns/auth
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ClipboardEvent, ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './auth.css';

export type CodeInputProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  /** The name of the group, for a screen reader. */
  label: string;
  length?: number;
  /** The digits. An empty box in the middle is a space. Leave it out, and the component keeps them itself. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (code: string) => void;
  /** Runs when the last empty box gets its digit. Send the code to your server here. */
  onComplete?: (code: string) => void;
  /** The code is right. The boxes turn green. */
  verified?: boolean;
  /** The name of one box. */
  digitLabel?: (n: number, length: number) => string;
};

/** One box for each digit. It goes to the next box by itself, and takes a code that somebody pastes. */
export function CodeInput({ label, length = 6, value, defaultValue = '', onValueChange, onComplete, verified = false, digitLabel = n => `Digit ${n}`, className = '', ...rest }: CodeInputProps) {
  // One place for each box, with a space for an empty one.
  const fit = (s: string) => s.padEnd(length).slice(0, length);
  const [own, setOwn] = useState(defaultValue);
  const code = fit(value ?? own);
  const box = useRef<HTMLDivElement>(null);
  const focus = (i: number) => box.current?.querySelectorAll('input')[Math.max(0, Math.min(length - 1, i))]?.focus();

  const write = (next: string) => {
    if (next === code) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next.trimEnd());
    if (!next.includes(' ') && next.length === length) onComplete?.(next);
  };
  const put = (i: number, text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, length - i);
    if (!digits) return;
    write(fit(code.slice(0, i) + digits + code.slice(i + digits.length)));
    focus(i + digits.length);
  };
  const clear = (i: number) => write(code.slice(0, i) + ' ' + code.slice(i + 1));

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    if (e.key !== 'Backspace') return;
    e.preventDefault();
    if (code[i] !== ' ') clear(i); else if (i) { clear(i - 1); focus(i - 1); }
  };

  return (
    <div role="group" aria-label={label} {...rest} ref={box} className={`kui-auth otp ${verified ? 'ok' : ''} ${className}`.trim()}>
      {Array.from({ length }, (_, i) => {
        const digit = code[i]?.trim() ?? '';
        return (
          <input key={i} inputMode="numeric" autoComplete={i ? 'off' : 'one-time-code'} aria-label={digitLabel(i + 1, length)} value={digit}
            onChange={e => { const t = e.target.value; if (!t) clear(i); else put(i, digit && t.length === 2 ? t.replace(digit, '') || digit : t); }}
            onFocus={e => e.target.select()} onKeyDown={e => onKeyDown(e, i)}
            onPaste={(e: ClipboardEvent) => { e.preventDefault(); put(i, e.clipboardData.getData('text')); }} />
        );
      })}
    </div>
  );
}

export type VerifyPanelProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  /** Where the code went. */
  text: ReactNode;
  /** The line under the boxes, for example "Resend code in 0:24". A screen reader reads it. */
  status?: ReactNode;
  verified?: boolean;
  /** Other ways to sign in, for example a passkey. */
  others?: { or: ReactNode; options: readonly { label: ReactNode; onClick: () => void }[] };
  /** The boxes for the code. */
  children: ReactNode;
};

export function VerifyPanel({ title, text, status, verified = false, others, children, className = '', ...rest }: VerifyPanelProps) {
  return (
    <div {...rest} className={`kui-auth panel ${className}`.trim()}>
      <b>{title}</b>
      <span className="sub">{text}</span>
      {children}
      <span className={verified ? 'st ok' : 'st'} role="status">{status}</span>
      {others && <><div className="or">{others.or}</div>{others.options.map((o, i) => <button key={i} type="button" className="alt" onClick={o.onClick}>{o.label}</button>)}</>}
    </div>
  );
}
