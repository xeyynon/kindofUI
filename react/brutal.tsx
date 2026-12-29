// Brutalism, from kindofui: https://kindofui.suryapratik.dev/patterns/brutal
// SPDX-License-Identifier: MIT-0
'use client';
import { Fragment } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './brutal.css';

export type RawPageProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
  /** The line of links under the title. */
  links?: readonly { label: ReactNode; href: string }[];
  /** The name of the line of links, for a screen reader. */
  linksLabel?: string;
  /** The last line of the page. */
  note?: ReactNode;
};

/** A page that looks as if it has no design: a serif font, blue links and plain lines. A <table> and an <a> in it get the look too. */
export function RawPage({ title, titleAs: Title = 'h2', links = [], linksLabel = 'Pages', note, className = '', children, ...rest }: RawPageProps) {
  return (
    <section {...rest} className={`kui-brutal ${className}`.trim()}>
      <Title className="ti">{title}</Title>
      {links.length > 0 && <nav aria-label={linksLabel}>{links.map((l, i) => <Fragment key={l.href}>{i > 0 && <span aria-hidden="true"> | </span>}<a href={l.href}>{l.label}</a></Fragment>)}</nav>}
      <hr />
      {children}
      {note && <><hr /><code>{note}</code></>}
    </section>
  );
}
