// Grain / noise texture, from kindofui: https://kindofui.suryapratik.dev/patterns/grain
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties } from 'react';
import './grain.css';

export type GrainProps = ComponentProps<'div'> & {
  /** How strong the grain is, from 0 to 1. */
  amount?: number;
};

/** Puts fine noise on its background, so a gradient looks like paper or film. Give it the background with style or className. The children stay clean. */
export function Grain({ amount = .9, className = '', style, children, ...rest }: GrainProps) {
  return (
    <div {...rest} className={`kui-grain ${className}`.trim()} style={{ '--grain': amount, ...style } as CSSProperties}>
      <div className="tx" style={{ zIndex: 1 }}>{children}</div>
    </div>
  );
}
