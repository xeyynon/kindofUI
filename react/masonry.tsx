// Masonry grid, from kindofui: https://kindofui.suryapratik.dev/patterns/masonry
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties } from 'react';
import './masonry.css';

export type MasonryProps = ComponentProps<'div'> & {
  /** The most columns that stand next to each other. */
  columns?: number;
  /** A column does not get narrower than this, in pixels. Then there are fewer columns. */
  minWidth?: number;
  /** The space between the parts, in pixels. */
  gap?: number;
};

/** Parts with different heights fill the columns without holes. The order goes down each column first, also for the Tab key. */
export function Masonry({ columns = 4, minWidth = 56, gap = 8, className = '', style, ...rest }: MasonryProps) {
  return (
    <div {...rest} className={`kui-masonry w ${className}`.trim()}
      style={{ columns: `${columns} ${minWidth}px`, columnGap: gap, '--gap': `${gap}px`, ...style } as CSSProperties} />
  );
}
