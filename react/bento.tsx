// Bento grid, from kindofui: https://kindofui.suryapratik.dev/patterns/bento
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './bento.css';

export type BentoGridProps = ComponentProps<'div'> & { columns?: number };

/** Boxes with different sizes that fill one block. Put <BentoTile> in it. */
export function BentoGrid({ columns = 4, className = '', style, ...rest }: BentoGridProps) {
  return <div {...rest} className={`kui-bento ${className}`.trim()} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }} />;
}

export type BentoTileProps = ComponentProps<'div'> & {
  /** The small line at the top. */
  label: ReactNode;
  /** The large words or the number. */
  value?: ReactNode;
  /** Two columns. */
  wide?: boolean;
  /** Two rows, and larger words. */
  tall?: boolean;
  tone?: 'white' | 'dark' | 'green' | 'blue';
};

export function BentoTile({ label, value, wide, tall, tone = 'white', className = '', children, ...rest }: BentoTileProps) {
  return (
    <div {...rest} className={[wide && 'wide', tall && 'tall', tone !== 'white' && tone, className].filter(Boolean).join(' ') || undefined}>
      <span>{label}</span>{value && <big>{value}</big>}{children}
    </div>
  );
}
