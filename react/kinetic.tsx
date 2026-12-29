// Kinetic typography, from kindofui: https://kindofui.suryapratik.dev/patterns/kinetic
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties } from 'react';
import './kinetic.css';

export type MarqueeProps = Omit<ComponentProps<'div'>, 'children'> & {
  children: string;
  /** Runs to the right, and is pink. */
  reverse?: boolean;
  /** How often the text stands in the line. A short text on a wide screen needs more. */
  copies?: number;
};

/** A line that runs without an end. A screen reader reads the text once. With reduced motion, it stands still. */
export function Marquee({ children, reverse, copies = 2, className = '', ...rest }: MarqueeProps) {
  const line = `${children} · `.repeat(copies);

  return (
    <div {...rest} role="img" aria-label={children} className={`kui-kinetic ${className}`.trim()}>
      <div className={reverse ? 'mq r' : 'mq'} aria-hidden="true"><span style={{ whiteSpace: 'pre' }}>{line}</span><span style={{ whiteSpace: 'pre' }}>{line}</span></div>
    </div>
  );
}

export type JumpingWordProps = Omit<ComponentProps<'div'>, 'children'> & { children: string };

/** Each letter goes down and up, one after the other. Use a short word. */
export function JumpingWord({ children, className = '', ...rest }: JumpingWordProps) {
  return (
    <div {...rest} role="img" aria-label={children} className={`kui-kinetic ${className}`.trim()}>
      <div className="w" aria-hidden="true">{[...children].map((letter, i) => <span key={i} style={{ '--d': `${i / 10}s` } as CSSProperties}>{letter}</span>)}</div>
    </div>
  );
}
