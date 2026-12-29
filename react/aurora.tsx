// Aurora / mesh gradient, from kindofui: https://kindofui.suryapratik.dev/patterns/aurora
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './aurora.css';

export type AuroraPanelProps = Omit<ComponentProps<'section'>, 'title'> & {
  title?: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** Soft coloured light that moves slowly behind your text. A <p> and a <button> in it get the look too. */
export function AuroraPanel({ title, titleAs: Title = 'h2', className = '', children, ...rest }: AuroraPanelProps) {
  return (
    <section {...rest} className={`kui-aurora ${className}`.trim()}>
      <span className="blob b1" aria-hidden="true" /><span className="blob b2" aria-hidden="true" /><span className="blob b3" aria-hidden="true" />
      <div className="in">{title && <Title className="ti">{title}</Title>}{children}</div>
    </section>
  );
}
