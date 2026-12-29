// 12-column grid, from kindofui: https://kindofui.suryapratik.dev/patterns/grid12
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './grid12.css';

export type GridProps = ComponentProps<'div'> & {
  columns?: number;
  /** The space between the columns and the rows, in pixels. */
  gap?: number;
  /** Shows the columns over the page, for work on a design. */
  showColumns?: boolean;
};

/** Twelve equal columns. Put <Col span={4}> in it. */
export function Grid({ columns = 12, gap = 8, showColumns = false, className = '', children, ...rest }: GridProps) {
  const style = { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap };

  return (
    <div {...rest} className={`kui-grid12 ${className}`.trim()}>
      {showColumns && <div className="cols" aria-hidden="true" style={style}>{Array.from({ length: columns }, (_, i) => <i key={i} />)}</div>}
      <div className="g" style={style}>{children}</div>
    </div>
  );
}

export type ColProps = ComponentProps<'div'> & {
  /** How many columns the part takes. */
  span: number;
  /** The first column of the part, counted from 1. Leave it out, and the part takes the next free place. */
  start?: number;
};

export function Col({ span, start, style, ...rest }: ColProps) {
  return <div {...rest} style={{ gridColumn: start ? `${start} / span ${span}` : `span ${span}`, ...style }} />;
}
