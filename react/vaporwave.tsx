// Vaporwave, from kindofui: https://kindofui.suryapratik.dev/patterns/vaporwave
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './vaporwave.css';

export type VaporSceneProps = Omit<ComponentProps<'section'>, 'title' | 'children'> & {
  /** Plain letters. The component makes the wide ones, and a screen reader gets the plain ones. */
  title: string;
  titleAs?: 'h1' | 'h2' | 'h3';
  /** The small line at the bottom, also in plain letters. */
  note?: string;
};

/** "MALL 95" becomes "ＭＡＬＬ ９５". */
const wide = (text: string) => text.replace(/[!-~]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xfee0));
const Wide = ({ text }: { text: string }) => <><span aria-hidden="true">{wide(text)}</span><span className="vh">{text}</span></>;

/** A sunset over a floor of squares. The font is VT323: load it on your page, or the monospace font of the system shows. */
export function VaporScene({ title, titleAs: Title = 'h2', note, className = '', ...rest }: VaporSceneProps) {
  return (
    <section {...rest} className={`kui-vaporwave ${className}`.trim()}>
      <span className="sky" aria-hidden="true" /><span className="sun" aria-hidden="true" /><span className="fl" aria-hidden="true" />
      <Title className="ti"><Wide text={title} /></Title>
      {note && <p className="sub"><Wide text={note} /></p>}
    </section>
  );
}
