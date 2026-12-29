// Card layout, from kindofui: https://kindofui.suryapratik.dev/patterns/cards
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './cards.css';

export type CardGridProps = ComponentProps<'ul'> & {
  /** How many cards stand next to each other. */
  columns?: number;
  /** The space between the cards, in pixels. */
  gap?: number;
};

/** A grid of equal cards. Put <Card> in it. */
export function CardGrid({ columns = 3, gap = 8, className = '', style, ...rest }: CardGridProps) {
  return (
    <ul role="list" {...rest} className={`kui-cards ${className}`.trim()}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap, ...style }} />
  );
}

export type CardProps = Omit<ComponentProps<'li'>, 'title'> & {
  /** A picture. It fills the top of the card. */
  media?: ReactNode;
  /** Put a link here when the card opens a page. */
  title: ReactNode;
};

export function Card({ media, title, className = '', children, ...rest }: CardProps) {
  return (
    <li {...rest} className={`cd ${className}`.trim()}>
      {media && <div className="im">{media}</div>}
      <div className="tx"><b>{title}</b>{children}</div>
    </li>
  );
}
