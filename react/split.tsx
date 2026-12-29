// Split screen, from kindofui: https://kindofui.suryapratik.dev/patterns/split
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './split.css';

export type SplitScreenProps = ComponentProps<'div'> & {
  /** The coloured side: the brand, a quote or a picture. */
  aside: ReactNode;
  /** The width of the coloured side, in percent. */
  asideWidth?: number;
};

/** Two sides of one screen. On a narrow screen they stand one under the other. The children are the side where people do something, for example a form. */
export function SplitScreen({ aside, asideWidth = 50, className = '', style, children, ...rest }: SplitScreenProps) {
  return (
    <div {...rest} className={`kui-split ${className}`.trim()} style={{ '--aside': `${asideWidth}%`, ...style } as CSSProperties}>
      <div className="l">{aside}</div>
      <div className="r">{children}</div>
    </div>
  );
}
