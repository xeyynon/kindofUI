// Goal-gradient effect, from kindofui: https://kindofui.suryapratik.dev/patterns/goalgradient
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './goalgradient.css';

export type StampCardProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** How many places the card has. */
  total: number;
  /** How many of them have a stamp. A new card can start with some, when they are a real gift. */
  stamps: number;
  countLabel?: (stamps: number, total: number) => string;
};

/** A loyalty card. The filled places show how near the goal is. */
export function StampCard({ title, total, stamps, countLabel = (n, of) => `${n} of ${of}`, className = '', ...rest }: StampCardProps) {
  return (
    <div {...rest} className={`kui-goalgradient ${className}`.trim()}>
      <b>{title}</b>
      <span className="dots" aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className={i < stamps ? 'on' : undefined} />)}</span>
      <span className="lf" role="status">{countLabel(stamps, total)}</span>
    </div>
  );
}
