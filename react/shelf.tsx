// Horizontal scroll rows (shelves), from kindofui: https://kindofui.suryapratik.dev/patterns/shelf
// SPDX-License-Identifier: MIT-0
'use client';
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './shelf.css';

export type ShelfProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: ReactNode;
  /** On the right of the title, for example a link to all items. Name the row in the link, because each row has one. */
  action?: ReactNode;
  /** High posters in place of wide pictures. */
  poster?: boolean;
};

/** One row that scrolls to the side. Put <ShelfItem> in it, and one Shelf under the other for a page. */
export function Shelf({ title, action, poster = false, className = '', children, ...rest }: ShelfProps) {
  const id = useId();

  return (
    <section {...rest} aria-labelledby={id} className={`kui-shelf ${className}`.trim()}>
      <div className="rh"><b id={id}>{title}</b>{action && <span>{action}</span>}</div>
      {/* With tabIndex, the arrow keys scroll the row. */}
      <div className={poster ? 'tk p' : 'tk'} role="group" aria-labelledby={id} tabIndex={0}>{children}</div>
    </section>
  );
}

export type ShelfItemProps = {
  title: ReactNode;
  /** With an address, the item is a link. */
  href?: string;
  /** The picture, as a CSS background. */
  background?: string;
  /** How much is watched or done, from 0 to 100. */
  progress?: number;
  progressLabel?: string;
};

export function ShelfItem({ title, href, background, progress, progressLabel = 'Watched' }: ShelfItemProps) {
  const inside = <>{title}{progress !== undefined && <i role="progressbar" aria-label={progressLabel} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} style={{ width: `${progress}%` }} />}</>;

  return href === undefined ? <div className="t" style={{ background }}>{inside}</div> : <a className="t" href={href} style={{ background }}>{inside}</a>;
}
