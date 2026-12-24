'use client';
import type { ComponentProps } from 'react';
import './holographic.css';

export type HoloCardProps = ComponentProps<'div'>;

/** A card with the colours of a hologram. They move slowly, and stand still with reduced motion. */
export function HoloCard({ className = '', ...rest }: HoloCardProps) {
  return <div {...rest} className={`kui-holographic cd ${className}`.trim()} />;
}
