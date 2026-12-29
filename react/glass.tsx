// Glassmorphism, from kindofui: https://kindofui.suryapratik.dev/patterns/glass
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './glass.css';

export type GlassCardProps = ComponentProps<'div'>;

/** A card like frosted glass. It needs a colourful background behind it, and it needs dark colours there, because the text is white. */
export function GlassCard({ className = '', ...rest }: GlassCardProps) {
  return <div {...rest} className={`kui-glass card ${className}`.trim()} />;
}
