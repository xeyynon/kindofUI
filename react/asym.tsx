// Asymmetric / broken grid, from kindofui: https://kindofui.suryapratik.dev/patterns/asym
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './asym.css';

export type BrokenGridProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** A picture. It stands a little turned behind the text. */
  media: ReactNode;
  /** A short mark for decoration, for example a number. A screen reader does not say it. */
  mark?: ReactNode;
  title: ReactNode;
};

/** A picture, a text box over its edge and a large mark: parts that overlap on purpose. */
export function BrokenGrid({ media, mark, title, className = '', children, ...rest }: BrokenGridProps) {
  return (
    <div {...rest} className={`kui-asym ${className}`.trim()}>
      {mark && <span className="big" aria-hidden="true">{mark}</span>}
      <div className="img">{media}</div>
      <div className="txt"><b>{title}</b>{children}</div>
      <span className="strip" aria-hidden="true" />
    </div>
  );
}
