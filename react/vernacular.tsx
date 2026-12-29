// Vernacular web, from kindofui: https://kindofui.suryapratik.dev/patterns/vernacular
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './vernacular.css';

export type StarPageProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
  /** The words on the road sign. Without them there is no sign. */
  sign?: ReactNode;
  /** The number of visitors. It is only a number that you give. */
  visitors?: number;
  /** The words before the number. */
  visitorsLabel?: ReactNode;
};

/** A page on a tiled background of stars. Put the text in <PageTable>, because letters on stars are hard to read. */
export function StarPage({ title, titleAs: Title = 'h2', sign, visitors, visitorsLabel = 'You are visitor', className = '', children, ...rest }: StarPageProps) {
  return (
    <div {...rest} className={`kui-vernacular ${className}`.trim()}>
      <Title className="ti">{title}</Title>
      {sign && <div className="uc"><b>{sign}</b></div>}
      {children}
      {visitors !== undefined && <p className="hit"><span>{visitorsLabel}</span> <span className="n">{String(visitors).padStart(7, '0')}</span></p>}
    </div>
  );
}

export type PageTableProps = { menuTitle: ReactNode; links: readonly { label: ReactNode; href: string; isNew?: boolean }[]; /** The mark on a link with isNew. */ newLabel?: ReactNode; children: ReactNode };

/** The menu on the left and the text on the right, in a table with a thick border, as in 1996. */
export function PageTable({ menuTitle, links, newLabel = 'NEW!', children }: PageTableProps) {
  return (
    <table role="none"><tbody><tr>
      <td className="lk"><b>{menuTitle}</b>{links.map(l => <span key={l.href}><a href={l.href}>{l.label}</a>{l.isNew && <em>{newLabel}</em>}</span>)}</td>
      <td>{children}</td>
    </tr></tbody></table>
  );
}
