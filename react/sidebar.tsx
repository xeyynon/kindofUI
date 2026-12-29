// Sidebar / drawer, from kindofui: https://kindofui.suryapratik.dev/patterns/sidebar
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './sidebar.css';

export type SidebarProps = Omit<ComponentProps<'nav'>, 'title' | 'children'> & {
  /** The name of the bar, for a screen reader. */
  label: string;
  title?: ReactNode;
  /** The first group often has no title. */
  groups: readonly { title?: string; links: readonly { label: ReactNode; href: string }[] }[];
  /** The address of the page that is open. */
  current?: string;
  /** Runs before a link opens. With a router: call e.preventDefault() and go to the address yourself. */
  onLink?: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
};

/** A bar on the left with groups of links. Many links scroll inside it. */
export function Sidebar({ label, title, groups, current, onLink, className = '', ...rest }: SidebarProps) {
  return (
    <nav aria-label={label} {...rest} className={`kui-sidebar sb ${className}`.trim()}>
      {title && <b>{title}</b>}
      {groups.map((g, i) => (
        <div key={g.title ?? i}>
          {g.title && <small>{g.title}</small>}
          <ul aria-label={g.title}>
            {g.links.map(l => <li key={l.href}><a href={l.href} className={l.href === current ? 'on' : undefined} aria-current={l.href === current ? 'page' : undefined} onClick={e => onLink?.(l.href, e)}>{l.label}</a></li>)}
          </ul>
        </div>
      ))}
    </nav>
  );
}
