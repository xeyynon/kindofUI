// Number stepper, from kindofui: https://kindofui.suryapratik.dev/patterns/numstep
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './numstep.css';

/** The other attributes of an <input> work here too: name, ref. */
export type NumberStepperProps = Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'role' | 'min' | 'max'> & {
  label: ReactNode;
  min: number;
  max: number;
  /** Leave it out, and the component keeps the number itself. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Says why the number was changed to the smallest or the largest one. */
  tooLow?: string;
  tooHigh?: string;
  /** Shows when the text is not a number. */
  notANumber?: string;
  /** The names of the two buttons. Say what they change, for example "One pack fewer". */
  lessLabel?: string;
  moreLabel?: string;
};

export function NumberStepper({ label, min, max, value, defaultValue = min, onValueChange, tooLow = `The smallest number is ${min}.`, tooHigh = `The largest number is ${max}.`, notANumber = `Type a number from ${min} to ${max}.`, lessLabel, moreLabel, disabled, id, className = '', ...rest }: NumberStepperProps) {
  const own = useId();
  const field = id ?? own;
  const [kept, setKept] = useState(defaultValue);
  const [draft, setDraft] = useState<string | null>(null);
  const [why, setWhy] = useState('');
  const now = value ?? kept;
  const what = typeof label === 'string' ? `${label}: ` : '';

  // Buttons, typing and arrow keys share this check.
  const set = (wanted: number) => {
    const next = Math.max(min, Math.min(max, wanted));
    setDraft(null);
    setWhy(next < wanted ? tooHigh : next > wanted ? tooLow : '');
    if (next === now) return;
    if (value === undefined) setKept(next);
    onValueChange?.(next);
  };
  const check = () => {
    if (draft === null) return;
    const typed = parseInt(draft, 10);
    if (Number.isNaN(typed)) { setDraft(null); setWhy(notANumber); } else set(typed);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    rest.onKeyDown?.(e);
    if (e.key === 'Enter') { check(); return; }
    const moves: Record<string, number> = { ArrowUp: now + 1, ArrowDown: now - 1, Home: min, End: max };
    const next = moves[e.key];
    if (next !== undefined) { e.preventDefault(); set(next); }
  };

  return (
    <div className={`kui-numstep ${className}`.trim()}>
      <div className="ln2">
        <label htmlFor={field}>{label}</label>
        <div className="ns">
          <button type="button" aria-label={lessLabel ?? `${what}one less`} tabIndex={-1} disabled={disabled || now <= min} onClick={() => set(now - 1)}>−</button>
          <input {...rest} id={field} disabled={disabled} inputMode="numeric" autoComplete="off" role="spinbutton" aria-valuemin={min} aria-valuemax={max} aria-valuenow={now}
            aria-describedby={`${field}-m`} value={draft ?? now} onChange={e => setDraft(e.target.value)} onBlur={e => { check(); rest.onBlur?.(e); }} onKeyDown={onKeyDown} />
          <button type="button" aria-label={moreLabel ?? `${what}one more`} tabIndex={-1} disabled={disabled || now >= max} onClick={() => set(now + 1)}>+</button>
        </div>
      </div>
      <p className="msg" id={`${field}-m`} role="status">{why || (now >= max ? tooHigh : '')}</p>
    </div>
  );
}
