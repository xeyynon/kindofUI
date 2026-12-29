// Claymorphism, from kindofui: https://kindofui.suryapratik.dev/patterns/clay
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './clay.css';

export type ClayCardProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  /** The small line under the title. */
  text?: ReactNode;
  icon?: ReactNode;
  /** The colour of the soft square. */
  color?: string;
};

/** A soft, round card like clay. The shadow is purple: put the card on a light purple background. */
export function ClayCard({ title, text, icon, color = '#ffb4c6', className = '', children, ...rest }: ClayCardProps) {
  return (
    <div {...rest} className={`kui-clay c ${className}`.trim()}>
      <span className="ic" aria-hidden="true" style={{ background: color }}>{icon}</span>{title}{text && <small>{text}</small>}{children}
    </div>
  );
}
