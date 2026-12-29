// Bauhaus, from kindofui: https://kindofui.suryapratik.dev/patterns/bauhaus
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './bauhaus.css';

export type BauhausPosterProps = Omit<ComponentProps<'section'>, 'title' | 'children'> & {
  /** Short lines work best. Break them with <br />. */
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
  /** The small line under the title. */
  note?: ReactNode;
};

/** A red square, a blue circle, a yellow triangle and a black bar, with the words at the bottom right. */
export function BauhausPoster({ title, titleAs: Title = 'h2', note, className = '', ...rest }: BauhausPosterProps) {
  return (
    <section {...rest} className={`kui-bauhaus ${className}`.trim()}>
      <span className="sq" aria-hidden="true" /><span className="ci" aria-hidden="true" /><span className="tr" aria-hidden="true" /><span className="bk" aria-hidden="true" />
      <div className="tx"><Title className="ti">{title}</Title>{note && <small>{note}</small>}</div>
    </section>
  );
}
