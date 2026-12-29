// Pull quote, from kindofui: https://kindofui.suryapratik.dev/patterns/pullquote
// SPDX-License-Identifier: MIT-0
import type { ComponentProps } from 'react';
import './pullquote.css';

export type PullQuoteProps = ComponentProps<'blockquote'> & {
  /** Set this when the sentence is not in the article itself. Then a screen reader reads it here. */
  onlyHere?: boolean;
};

/** One strong sentence from the article, large. It is in the text already, so a screen reader does not read it a second time. Put only text in it, no links. */
export function PullQuote({ onlyHere = false, className = '', ...rest }: PullQuoteProps) {
  return <blockquote aria-hidden={onlyHere ? undefined : true} {...rest} className={`kui-pullquote ${className}`.trim()} />;
}
