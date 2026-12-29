// Label placement, from kindofui: https://kindofui.suryapratik.dev/patterns/labels
// SPDX-License-Identifier: MIT-0
'use client';
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './labels.css';

/** All attributes of an <input> work here: type, value, onChange, name, required, ref. */
export type LabelledFieldProps = ComponentProps<'input'> & {
  /** Always stands above the field, also when there is text in it. */
  label: ReactNode;
  /** Help that people need before they type. Do not put it in the placeholder. */
  hint?: ReactNode;
  /** What is wrong and how to repair it. A screen reader reads it with the field. */
  error?: ReactNode;
};

/** The label, the value and the error are all visible at the same time. */
export function LabelledField({ label, hint, error, id, className = '', ...rest }: LabelledFieldProps) {
  const own = useId(), field = id ?? own, help = [rest['aria-describedby'], hint && `${field}-h`, error && `${field}-e`].filter(Boolean).join(' ');

  return (
    <div className={`kui-labels ${className}`.trim()}>
      <div className="f">
        <label htmlFor={field}>{label}</label>
        {hint && <small className="note" id={`${field}-h`}>{hint}</small>}
        <input {...rest} id={field} aria-invalid={error ? true : rest['aria-invalid']} aria-describedby={help || undefined} />
        {error && <span className="err" id={`${field}-e`}>{error}</span>}
      </div>
    </div>
  );
}
