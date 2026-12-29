// Postel's law, from kindofui: https://kindofui.suryapratik.dev/patterns/postel
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './postel.css';

export type PhoneRules = {
  /** The country code without the plus sign, for example "91". */
  countryCode: string;
  /** How many digits a number has after the country code. */
  digits: number;
};

export type PhoneResult = { number: string } | { problem: 'empty' } | { problem: 'sign'; sign: string } | { problem: 'length'; count: number };

/** "+91 98765-43210", "098765 43210" and "(98765) 43210" all give "+919876543210". It asks when the number is not clear, and does not guess. */
export function readPhone(text: string, { countryCode, digits }: PhoneRules): PhoneResult {
  if (!text.trim()) return { problem: 'empty' };
  const sign = text.replace(/[\d\s().+-]/g, '');
  if (sign) return { problem: 'sign', sign: [...sign][0] ?? '' };
  const all = text.replace(/\D/g, '');
  const before = ['00' + countryCode, countryCode, '0'].find(b => all.startsWith(b) && all.length === b.length + digits) ?? '';
  const count = all.length - before.length;
  return count === digits ? { number: `+${countryCode}${all.slice(before.length)}` } : { problem: 'length', count };
}

export type PhoneFieldProps = Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'name'> & Partial<PhoneRules> & {
  label: ReactNode;
  defaultValue?: string;
  /** Your form gets the clean number under this name. */
  name?: string;
  /** The clean number, or "" while it is not clear. */
  onNumberChange?: (number: string) => void;
  /** The line under the field. */
  say?: (result: PhoneResult, rules: PhoneRules) => ReactNode;
};

const words = (r: PhoneResult, { countryCode, digits }: PhoneRules) =>
  'number' in r ? `Saved as +${countryCode} ${r.number.slice(countryCode.length + 1).replace(/(\d{5})(?=\d)/g, '$1 ')}.`
    : r.problem === 'empty' ? 'Type a number.'
    : r.problem === 'sign' ? `Please check: "${r.sign}" is not part of a number.`
    : `Please check: this has ${r.count} ${r.count === 1 ? 'digit' : 'digits'}, not ${digits}.`;

/** People type the number as they like. The field cleans it, and complains only after they leave the field. */
export function PhoneField({ label, defaultValue = '', name, countryCode = '91', digits = 10, onNumberChange, say = words, className = '', id, onChange, onBlur, ...rest }: PhoneFieldProps) {
  const [text, setText] = useState(defaultValue);
  const [left, setLeft] = useState(defaultValue !== '');
  const own = useId(), field = id ?? own;
  const rules = { countryCode, digits }, result = readPhone(text, rules), good = 'number' in result;

  return (
    <div className={`kui-postel ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      <input autoComplete="tel" {...rest} id={field} type="tel" value={text} aria-describedby={`${own}-say`} aria-invalid={(left && !good && text !== '') || undefined}
        onChange={e => { const r = readPhone(e.target.value, rules); setText(e.target.value); onChange?.(e); onNumberChange?.('number' in r ? r.number : ''); }}
        onBlur={e => { setLeft(true); onBlur?.(e); }} />
      {name && <input type="hidden" name={name} value={good ? result.number : ''} />}
      <p id={`${own}-say`} role="status">{(good || left) && say(result, rules)}</p>
    </div>
  );
}
