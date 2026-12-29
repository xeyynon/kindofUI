// ASCII / dithering, from kindofui: https://kindofui.suryapratik.dev/patterns/ascii
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './ascii.css';

export type AsciiProgressProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: string;
  /** From 0 to 100. */
  value: number;
  /** How many signs the bar has. */
  length?: number;
};

/** A progress bar from letters: LOADING [######----] 62% */
export function AsciiProgress({ label, value, length = 10, className = '', ...rest }: AsciiProgressProps) {
  const now = Math.max(0, Math.min(100, Math.round(value))), full = Math.round(now / 100 * length);

  return (
    <div {...rest} role="progressbar" aria-label={label} aria-valuenow={now} aria-valuemin={0} aria-valuemax={100} className={`kui-ascii bar3 ${className}`.trim()}>
      {label} [{'#'.repeat(full)}{'-'.repeat(length - full)}] {now}%
    </div>
  );
}

export type AsciiArtProps = Omit<ComponentProps<'pre'>, 'children'> & {
  /** What the picture shows. A screen reader says this and not the signs. */
  label: string;
  children: string;
};

export function AsciiArt({ label, children, className = '', ...rest }: AsciiArtProps) {
  return <pre {...rest} role="img" aria-label={label} className={`kui-ascii ${className}`.trim()}>{children}</pre>;
}
