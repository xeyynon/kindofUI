// Neo-brutalism, from kindofui: https://kindofui.suryapratik.dev/patterns/neobrutal
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './neobrutal.css';

export type NeoCardProps = Omit<ComponentProps<'div'>, 'title'> & {
  title?: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3' | 'h4';
};

/** A white box with a thick black line and a hard shadow. */
export function NeoCard({ title, titleAs: Title = 'h2', className = '', children, ...rest }: NeoCardProps) {
  return <div {...rest} className={`kui-neobrutal card ${className}`.trim()}>{title && <Title className="ti">{title}</Title>}{children}</div>;
}

export type NeoButtonProps = ComponentProps<'button'> & {
  /** Mint in place of pink, for the second button. */
  second?: boolean;
};

/** The button goes down into its shadow while you press it. */
export function NeoButton({ second, className = '', ...rest }: NeoButtonProps) {
  return <button type="button" {...rest} className={`kui-neobrutal ${second ? 'alt ' : ''}${className}`.trim()} />;
}

export type NeoTagProps = ComponentProps<'span'> & { color?: string };

export function NeoTag({ color, className = '', style, ...rest }: NeoTagProps) {
  return <span {...rest} className={`kui-neobrutal tag ${className}`.trim()} style={{ background: color, ...style }} />;
}
