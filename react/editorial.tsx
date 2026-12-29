// Editorial / typography-led, from kindofui: https://kindofui.suryapratik.dev/patterns/editorial
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './editorial.css';

export type EditorialProps = Omit<ComponentProps<'article'>, 'title'> & {
  /** The small red line over the title. */
  kicker?: ReactNode;
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
  /** Who wrote it, and how long it takes to read. */
  byline?: ReactNode;
};

/** A story as in a magazine: a large title, two columns and a large first letter. The title font is DM Serif Display: load it on your page, or Georgia shows. */
export function Editorial({ kicker, title, titleAs: Title = 'h2', byline, className = '', children, ...rest }: EditorialProps) {
  return (
    <article {...rest} className={`kui-editorial ${className}`.trim()}>
      {kicker && <span className="kick">{kicker}</span>}
      <Title className="ti">{title}</Title>
      {byline && <div className="by">{byline}</div>}
      <div className="cols">{children}</div>
    </article>
  );
}
