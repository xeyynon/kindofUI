// Miller's law (chunking), from kindofui: https://kindofui.suryapratik.dev/patterns/miller
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './miller.css';

export type ChunksProps = Omit<ComponentProps<'code'>, 'children'> & {
  /** A long number or code, without spaces. */
  value: string;
  /** The length of each group: one number for all, or a list, for example [5, 5]. The last length counts for the rest. */
  size?: number | readonly number[];
};

function groups(value: string, size: number | readonly number[]) {
  const sizes = typeof size === 'number' ? [size] : size, out: string[] = [];
  for (let at = 0, i = 0; at < value.length; i++) {
    const n = Math.max(1, sizes[Math.min(i, sizes.length - 1)] ?? 4);
    out.push(value.slice(at, at + n));
    at += n;
  }
  return out;
}

/** Shows a long value in small groups, so people can read it back and check it. */
export function Chunks({ value, size = 4, className = '', ...rest }: ChunksProps) {
  return <code {...rest} className={`kui-miller ${className}`.trim()}>{groups(value, size).join(' ')}</code>;
}
