// Swiss / International style, from kindofui: https://kindofui.suryapratik.dev/patterns/swiss
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './swiss.css';

export type SwissPosterProps = Omit<ComponentProps<'section'>, 'title'> & {
  /** The small bold line at the top. */
  mark?: ReactNode;
  /** Short lines work best. Break them with <br />. */
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** A grid of six columns, a red block and a black circle. What you put in it is the small text at the bottom, in two columns. */
export function SwissPoster({ mark, title, titleAs: Title = 'h2', className = '', children, ...rest }: SwissPosterProps) {
  return (
    <section {...rest} className={`kui-swiss ${className}`.trim()}>
      {mark && <span className="no">{mark}</span>}
      <div className="red" aria-hidden="true" />
      <Title className="ti">{title}</Title>
      <span className="circ" aria-hidden="true" />
      {children && <div className="small">{children}</div>}
    </section>
  );
}
