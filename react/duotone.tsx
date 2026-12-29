// Duotone, from kindofui: https://kindofui.suryapratik.dev/patterns/duotone
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './duotone.css';

export type DuotoneProps = ComponentProps<'div'> & {
  /** Any picture. It loses its own colours. */
  media: ReactNode;
  /** The colour of the dark parts of the picture. */
  dark?: string;
  /** The colour of the light parts. */
  light?: string;
};

/** A picture in two colours, with your text on it at the bottom. Check that the text is easy to read on the light parts too. */
export function Duotone({ media, dark = '#2b0a6b', light = '#ff4f8b', className = '', children, ...rest }: DuotoneProps) {
  return (
    <div {...rest} className={`kui-duotone ${className}`.trim()}>
      <span className="ph">{media}</span>
      <span className="o1" aria-hidden="true" style={{ background: dark }} /><span className="o2" aria-hidden="true" style={{ background: light }} />
      <div className="tx">{children}</div>
    </div>
  );
}
