// Flat design, from kindofui: https://kindofui.suryapratik.dev/patterns/flat
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './flat.css';

export type FlatTilesProps = ComponentProps<'div'> & { columns?: number };

/** Plain coloured tiles without shadows. Put <FlatTile> in it. */
export function FlatTiles({ columns = 4, className = '', style, ...rest }: FlatTilesProps) {
  return <div {...rest} className={`kui-flat ${className}`.trim()} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }} />;
}

export type FlatTileProps = Omit<ComponentProps<'div'>, 'color' | 'children'> & {
  label: ReactNode;
  icon?: ReactNode;
  /** The background. White text needs a dark colour: check that the contrast is 4.5 or more. */
  color: string;
  /** Dark text for a light colour. */
  darkText?: boolean;
  /** With an address, the whole tile is a link. */
  href?: string;
  wide?: boolean;
  tall?: boolean;
};

export function FlatTile({ label, icon, color, darkText, href, wide, tall, className = '', style, ...rest }: FlatTileProps) {
  return (
    <div {...rest} className={[wide && 'w2', tall && 'h2', className].filter(Boolean).join(' ') || undefined} style={{ background: color, color: darkText ? '#151821' : undefined, ...style }}>
      <i aria-hidden="true">{icon}</i><span>{href === undefined ? label : <a href={href}>{label}</a>}</span>
    </div>
  );
}
