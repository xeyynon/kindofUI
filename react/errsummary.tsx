// Error summary on submit, from kindofui: https://kindofui.suryapratik.dev/patterns/errsummary
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './errsummary.css';

export type ErrorSummaryProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** The id of each field that is wrong, and what to do about it. The box is not there when the list is empty. */
  errors: readonly { fieldId: string; message: ReactNode }[];
  /** Add 1 each time somebody sends the form. The focus then goes to the box. */
  attempt: number;
};

/** Stands above a form and lists every problem. Each one is a link to its field. */
export function ErrorSummary({ title, errors, attempt, className = '', ...rest }: ErrorSummaryProps) {
  const titleId = useId();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (attempt) box.current?.focus(); }, [attempt]);

  if (!errors.length) return null;
  return (
    <div className="kui-errsummary">
      <div role="alert" aria-labelledby={titleId} {...rest} ref={box} tabIndex={-1} className={`sum ${className}`.trim()}>
        <b id={titleId}>{title}</b>
        {errors.map(e => (
          <a key={e.fieldId} href={`#${e.fieldId}`} onClick={x => { x.preventDefault(); document.getElementById(e.fieldId)?.focus(); }}>{e.message}</a>
        ))}
      </div>
    </div>
  );
}

export type SummaryFieldProps = Omit<ComponentProps<'input'>, 'id'> & {
  id: string;
  label: ReactNode;
  error?: ReactNode;
};

/** A field that shows the same message as the box. */
export function SummaryField({ id, label, error, className = '', ...rest }: SummaryFieldProps) {
  return (
    <div className={`kui-errsummary field ${error ? 'bad' : ''} ${className}`.trim()}>
      <label htmlFor={id}>{label}</label>
      {error && <span className="msg" id={`${id}-e`}>{error}</span>}
      <input autoComplete="off" {...rest} id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : undefined} />
    </div>
  );
}
