// Monochrome, from kindofui: https://kindofui.suryapratik.dev/patterns/monochrome
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './monochrome.css';

export type MonoProductProps = Omit<ComponentProps<'section'>, 'title'> & {
  /** Stands on the black half. Use a white drawing, or a photo without colors. */
  picture: ReactNode;
  /** The small line over the title. */
  label?: ReactNode;
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** A product in black, white and grey. A <p>, a <b> for the price and a <button> in it get the look. The fonts are Bricolage Grotesque and JetBrains Mono: load them on your page, or the fonts of the system show. */
export function MonoProduct({ picture, label, title, titleAs: Title = 'h2', className = '', children, ...rest }: MonoProductProps) {
  return (
    <section {...rest} className={`kui-monochrome ${className}`.trim()}>
      <div className="l">{picture}</div>
      <div className="r">{label && <small>{label}</small>}<Title className="ti">{title}</Title>{children}</div>
    </section>
  );
}
