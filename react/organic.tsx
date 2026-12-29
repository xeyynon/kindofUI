// Organic / biophilic, from kindofui: https://kindofui.suryapratik.dev/patterns/organic
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './organic.css';

export type OrganicCardProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** A drawing or a picture. It stands in a soft shape that changes slowly. */
  art: ReactNode;
  /** The small line over the title. */
  label?: ReactNode;
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** A card in the colours of plants and earth. A <p> and a <button> in it get the look too. */
export function OrganicCard({ art, label, title, titleAs: Title = 'h2', className = '', children, ...rest }: OrganicCardProps) {
  return (
    <div {...rest} className={`kui-organic ${className}`.trim()}>
      <div className="blob">{art}</div>
      <div>{label && <small>{label}</small>}<Title className="ti">{title}</Title>{children}</div>
    </div>
  );
}
