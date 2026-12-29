// Minimalism, from kindofui: https://kindofui.suryapratik.dev/patterns/minimal
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './minimal.css';

export type MinimalPanelProps = Omit<ComponentProps<'section'>, 'title'> & {
  /** The small line over the title. */
  label?: ReactNode;
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** Much white space and one large title. A <p> and an <a> in it get the look too. The font is Figtree: load it on your page, or the font of the system shows. */
export function MinimalPanel({ label, title, titleAs: Title = 'h2', className = '', children, ...rest }: MinimalPanelProps) {
  return (
    <section {...rest} className={`kui-minimal ${className}`.trim()}>
      {label && <small>{label}</small>}
      <Title className="ti">{title}</Title>
      {children}
    </section>
  );
}
