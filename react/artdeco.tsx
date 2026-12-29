// Art Deco, from kindofui: https://kindofui.suryapratik.dev/patterns/artdeco
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './artdeco.css';

export type DecoPanelProps = Omit<ComponentProps<'section'>, 'title'> & {
  /** The small line over the title. */
  label?: ReactNode;
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** Gold on dark blue, a double line and a fan of rays. A <span> and a <button> in it get the look too. The title font is Poiret One: load it on your page, or Georgia shows. */
export function DecoPanel({ label, title, titleAs: Title = 'h2', className = '', children, ...rest }: DecoPanelProps) {
  return (
    <section {...rest} className={`kui-artdeco ${className}`.trim()}>
      <span className="fan" aria-hidden="true" />
      <div className="box">{label && <small>{label}</small>}<Title className="ti">{title}</Title>{children}</div>
    </section>
  );
}
