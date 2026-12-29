// Select, from kindofui: https://kindofui.suryapratik.dev/patterns/select
// SPDX-License-Identifier: MIT-0
'use client';
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './select.css';

export type SelectGroup = { label: string; options: readonly string[] };

/** All attributes of a <select> work here too: value, defaultValue, onChange, name, required, ref. */
export type SelectProps = Omit<ComponentProps<'select'>, 'children' | 'multiple' | 'size'> & {
  label: ReactNode;
  options: readonly (string | SelectGroup)[];
  /** The first line of the list. It has an empty value. */
  placeholder?: string;
  /** Says what is wrong. The field gets a red border. */
  error?: string;
  /** Says what happens, for example "Loading cities…". */
  message?: string;
};

export function Select({ label, options, placeholder, error, message, id, className = '', ...rest }: SelectProps) {
  const own = useId();
  const field = id ?? own;

  return (
    <div className={`kui-select ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      <select {...rest} id={field} className={error ? 'bad' : undefined} aria-invalid={error ? true : undefined} aria-describedby={`${field}-note`}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map(o => typeof o === 'string'
          ? <option key={o}>{o}</option>
          : <optgroup key={o.label} label={o.label}>{o.options.map(x => <option key={x}>{x}</option>)}</optgroup>)}
      </select>
      <p className="m" id={`${field}-note`} aria-live="polite">{error || message}</p>
    </div>
  );
}
