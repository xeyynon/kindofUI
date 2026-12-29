// Error states, from kindofui: https://kindofui.suryapratik.dev/patterns/errors
// SPDX-License-Identifier: MIT-0
'use client';
import { useSyncExternalStore } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './errors.css';

const sign = <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14Zm-.75-10.5h1.5v4.5h-1.5V4.5Zm0 6h1.5V12h-1.5v-1.5Z" /></svg>;

type Action = { label: ReactNode; onClick: () => void };
const buttons = (actions: readonly Action[]) => actions.map((a, i) => <button key={i} type="button" className="lk" onClick={a.onClick}>{a.label}</button>);

export type NotFoundProps = Omit<ComponentProps<'div'>, 'children' | 'title'> & {
  /** The large text, for example "404". */
  title: ReactNode;
  children: ReactNode;
  actions?: readonly Action[];
};

/** A page that is not there, with a way out. */
export function NotFound({ title, children, actions = [], className = '', ...rest }: NotFoundProps) {
  return <div {...rest} className={`kui-errors nf ${className}`.trim()}><b>{title}</b><span>{children}</span>{buttons(actions)}</div>;
}

const listen = (run: () => void) => {
  window.addEventListener('online', run);
  window.addEventListener('offline', run);
  return () => { window.removeEventListener('online', run); window.removeEventListener('offline', run); };
};

export type OfflineBarProps = ComponentProps<'div'> & {
  /** Leave it out, and the component asks the browser. */
  offline?: boolean;
};

/** Shows only while there is no connection. Say what happens with the changes of the person. */
export function OfflineBar({ offline, children, className = '', ...rest }: OfflineBarProps) {
  const lost = useSyncExternalStore(listen, () => !navigator.onLine, () => false);
  return (
    <div {...rest} className={`kui-errors ${className}`.trim()} role="status">
      {(offline ?? lost) && (
        <div className="ban">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M1.5 6a9 9 0 0 1 4-2.2M14.5 6a9 9 0 0 0-3.2-1.9M4 8.6a5.5 5.5 0 0 1 2-1.2M12 8.6a5.5 5.5 0 0 0-1.4-1M8 12h.01M2 2l12 12" /></svg>
          <span>{children}</span>
        </div>
      )}
    </div>
  );
}

/** The line under a field that is wrong. Give the field aria-invalid, and aria-describedby with the id of this line. */
export function FieldError({ children, className = '', ...rest }: ComponentProps<'span'> & { id: string }) {
  return <span {...rest} className={`kui-errors m ${className}`.trim()}>{sign}<span>{children}</span></span>;
}

export type ErrorMessageProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  /** What to do about it. */
  children: ReactNode;
  actions?: readonly Action[];
};

/** Says what happened and how to go on. A screen reader reads it at once. */
export function ErrorMessage({ title, children, actions = [], className = '', ...rest }: ErrorMessageProps) {
  return (
    <div role="alert" {...rest} className={`kui-errors fb2 ${className}`.trim()}>
      {sign}
      <div><b>{title}</b><span>{children}</span>{actions.length > 0 && <div className="ac">{buttons(actions)}</div>}</div>
    </div>
  );
}
