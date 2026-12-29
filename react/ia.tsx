// Information architecture (sitemap), from kindofui: https://kindofui.suryapratik.dev/patterns/ia
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties } from 'react';
import './ia.css';

export type SitePage = {
  name: string;
  /** With an address, the name is a link. */
  href?: string;
  pages?: readonly SitePage[];
};

const Name = ({ page, className }: { page: SitePage; className: string }) =>
  page.href === undefined ? <span className={className}>{page.name}</span> : <a className={className} href={page.href}>{page.name}</a>;

export type SitemapProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** The first page, with the sections under it and the pages of each section: three levels. */
  root: SitePage;
  label?: string;
};

/** The pages of a site as a tree. */
export function Sitemap({ root, label = 'Sitemap', className = '', ...rest }: SitemapProps) {
  const sections = root.pages ?? [], n = Math.max(1, sections.length);

  return (
    <nav {...rest} aria-label={label} className={`kui-ia ${className}`.trim()}>
      <div className="tree">
        <Name page={root} className="nd r" />
        <ul className="lv" role="list" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, '--end': `${50 / n}%` } as CSSProperties}>
          {sections.map(s => (
            <li key={s.name} className="br">
              <Name page={s} className="nd" />
              {s.pages && <ul role="list">{s.pages.map(p => <li key={p.name}><Name page={p} className="lf" /></li>)}</ul>}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
