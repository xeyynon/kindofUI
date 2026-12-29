// Cyberpunk / synthwave neon, from kindofui: https://kindofui.suryapratik.dev/patterns/neon
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './neon.css';

export type NeonSceneProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** A glowing title over a sun and a grid floor. A <button> in it gets the neon line. */
export function NeonScene({ title, titleAs: Title = 'h2', className = '', children, ...rest }: NeonSceneProps) {
  return (
    <section {...rest} className={`kui-neon ${className}`.trim()}>
      <span className="sun" aria-hidden="true" /><span className="floor" aria-hidden="true" />
      <div className="in"><Title className="ti">{title}</Title>{children}</div>
    </section>
  );
}
