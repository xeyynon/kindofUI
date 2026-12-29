// Radio buttons, from kindofui: https://kindofui.suryapratik.dev/patterns/radio
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './radio.css';

export type RadioOption<V extends string> = {
  value: V;
  label: ReactNode;
  /** Small text under the label. */
  note?: ReactNode;
  /** Text on the right, for example a price. */
  detail?: ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps<V extends string> = Omit<ComponentProps<'fieldset'>, 'children' | 'defaultValue' | 'onChange'> & {
  legend: ReactNode;
  options: readonly RadioOption<V>[];
  error?: string;
  /** The chosen value, or null for none. Leave it out, and the component keeps it itself. */
  value?: V | null;
  defaultValue?: V;
  onValueChange?: (value: V) => void;
};

/** Real radio buttons: Tab reaches the chosen one, and the arrow keys choose another. With a name, the value goes out with your form. */
export function RadioGroup<V extends string>({ legend, options, error, name, value, defaultValue, onValueChange, className = '', ...rest }: RadioGroupProps<V>) {
  const id = useId();
  const [own, setOwn] = useState<V | null>(defaultValue ?? null);
  const now = value === undefined ? own : value;

  const pick = (next: V) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <div className={`kui-radio ${className}`.trim()}>
      <fieldset {...rest} className={error ? 'bad' : undefined} aria-describedby={`${id}-e`}>
        <legend>{legend}</legend>
        <p className="er" id={`${id}-e`} role="alert">{error}</p>
        <div className="op">
          {options.map(o => (
            <label key={o.value}>
              <input type="radio" name={name ?? id} value={o.value} disabled={o.disabled} checked={o.value === now} onChange={() => pick(o.value)} />
              <span>{o.label}{o.note && <small>{o.note}</small>}</span>
              {o.detail && <em>{o.detail}</em>}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
