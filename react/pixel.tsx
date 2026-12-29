// Pixel art, from kindofui: https://kindofui.suryapratik.dev/patterns/pixel
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './pixel.css';

export type PixelButtonProps = ComponentProps<'button'> & {
  /** Green: the button that people press most. */
  main?: boolean;
};

/** A button from an old game. The font is Press Start 2P: load it on your page, or a normal monospace font shows. */
export function PixelButton({ main, className = '', ...rest }: PixelButtonProps) {
  return <button type="button" {...rest} className={`kui-pixel pb ${main ? 'on ' : ''}${className}`.trim()} />;
}

export type PixelHeartsProps = Omit<ComponentProps<'span'>, 'children'> & {
  value: number;
  max?: number;
  /** What a screen reader says. */
  label?: string;
};

/** Lives as hearts. An empty heart is a lost life. */
export function PixelHearts({ value, max = 3, label = `${value} of ${max} lives`, className = '', ...rest }: PixelHeartsProps) {
  return <span {...rest} role="img" aria-label={label} className={`kui-pixel ${className}`.trim()}>{Array.from({ length: max }, (_, i) => <i key={i} className={i < value ? 'ht' : 'ht e'} />)}</span>;
}
