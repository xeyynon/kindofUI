// Loaders & progress, from kindofui: https://kindofui.suryapratik.dev/patterns/loaders
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './loaders.css';

type Part = Omit<ComponentProps<'span'>, 'children'> & {
  /** What a screen reader says, for example "Loading messages". */
  label: string;
};
const cut = (n: number) => Math.round(Math.max(0, Math.min(100, n)));

/** For a short wait with no known end. */
export function Spinner({ label, className = '', ...rest }: Part) {
  return <span role="img" aria-label={label} {...rest} className={`kui-loaders ${className}`.trim()}><span className="sp1" /></span>;
}

/** Somebody writes an answer. */
export function TypingDots({ label, className = '', ...rest }: Part) {
  return <span role="img" aria-label={label} {...rest} className={`kui-loaders ${className}`.trim()}><span className="dts"><i /><i /><i /></span></span>;
}

export type ProgressProps = Part & {
  /** 0 to 100. */
  value: number;
};

export function ProgressRing({ value, label, className = '', ...rest }: ProgressProps) {
  const p = cut(value);
  return (
    <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} {...rest} className={`kui-loaders ${className}`.trim()}>
      <span className="ring" style={{ '--p': p } as CSSProperties}><b>{p}%</b></span>
    </span>
  );
}

export function ProgressBar({ value, label, text, className = '', ...rest }: ProgressProps & { /** Shows under the bar, for example "1.2 of 4.2 MB". */ text?: string }) {
  const p = cut(value);
  return (
    <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} aria-valuetext={text} {...rest} className={`kui-loaders wide ${className}`.trim()}>
      <span className="pbar"><i style={{ width: `${p}%` }} /></span>
      {text && <span className="txt">{text}</span>}
    </span>
  );
}

export type LoadingButtonProps = Omit<ComponentProps<'button'>, 'disabled'> & {
  busy: boolean;
  /** Shows while the button works. */
  busyLabel: ReactNode;
};

/** While it works, the button keeps the focus and a press does nothing. */
export function LoadingButton({ busy, busyLabel, onClick, children, className = '', ...rest }: LoadingButtonProps) {
  return (
    <span className="kui-loaders">
      <button type="button" {...rest} className={`lb ${busy ? 'busy' : ''} ${className}`.trim()} aria-disabled={busy || undefined} onClick={e => { if (busy) e.preventDefault(); else onClick?.(e); }}>{busy ? busyLabel : children}</button>
    </span>
  );
}
