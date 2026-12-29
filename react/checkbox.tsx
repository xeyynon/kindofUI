// Checkbox, from kindofui: https://kindofui.suryapratik.dev/patterns/checkbox
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './checkbox.css';

export type CheckboxOption = {
  value: string;
  label: ReactNode;
  /** Small text under the label, for example why the box is off. */
  note?: ReactNode;
  /** Text on the right, for example a size. */
  detail?: ReactNode;
  disabled?: boolean;
};

export type CheckboxGroupProps = Omit<ComponentProps<'fieldset'>, 'children' | 'defaultValue' | 'onChange'> & {
  legend: ReactNode;
  options: readonly CheckboxOption[];
  /** The label of a box on top that ticks all of them. Leave it out for no such box. */
  all?: ReactNode;
  hint?: ReactNode;
  error?: string;
  /** The values of the ticked boxes. Leave it out, and the component keeps them itself. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
};

/** The boxes are real check boxes. With a name, their values go out with your form. */
export function CheckboxGroup({ legend, options, all, hint, error, name, value, defaultValue = [], onValueChange, className = '', ...rest }: CheckboxGroupProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultValue);
  const top = useRef<HTMLInputElement>(null);
  const now = value ?? own;
  const free = options.filter(o => !o.disabled);
  const ticked = free.filter(o => now.includes(o.value)).length;
  const some = ticked > 0 && ticked < free.length;

  // The line for "some of them" has no attribute in HTML.
  useEffect(() => { if (top.current) top.current.indeterminate = some; }, [some, now]);

  const set = (next: string[]) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  const turn = (v: string, on: boolean) => set(options.map(o => o.value).filter(x => x === v ? on : now.includes(x)));

  return (
    <div className={`kui-checkbox ${className}`.trim()}>
      <fieldset {...rest} className={error ? 'bad' : undefined} aria-describedby={`${id}-h ${id}-e`}>
        <legend>{legend}</legend>
        <p className="h" id={`${id}-h`}>{hint}</p>
        <p className="er" id={`${id}-e`} role="alert">{error}</p>
        {all && (
          <label className="all">
            <input ref={top} type="checkbox" checked={ticked === free.length} onChange={e => set(e.target.checked ? free.map(o => o.value) : [])} /><span>{all}</span>
          </label>
        )}
        {options.map(o => (
          <label key={o.value} className={all ? 'in' : undefined}>
            <input type="checkbox" name={name} value={o.value} disabled={o.disabled} checked={!o.disabled && now.includes(o.value)} onChange={e => turn(o.value, e.target.checked)} />
            <span>{o.label}{o.note && <small>{o.note}</small>}</span>
            {o.detail && <em>{o.detail}</em>}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
