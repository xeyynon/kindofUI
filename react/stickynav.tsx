// Top navbar (sticky header), from kindofui: https://kindofui.vercel.app/patterns/stickynav
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './stickynav.css';

export type NavbarProps = Omit<ComponentProps<'header'>, 'children'> & {
  brand: ReactNode;
  /** The name of the links, for a screen reader. */
  label: string;
  links: readonly { label: ReactNode; href: string }[];
  /** The address of the page that is open. */
  current?: string;
  /** Runs before a link opens. With a router: call e.preventDefault() and go to the address yourself. */
  onLink?: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
};

/** Stays at the top while the page scrolls. For jumps inside the page, set scroll-padding-top on the page, so the bar covers no heading. */
export function Navbar({ brand, label, links, current, onLink, className = '', ...rest }: NavbarProps) {
  return (
    <header {...rest} className={`kui-stickynav hd ${className}`.trim()}>
      <b>{brand}</b>
      <nav aria-label={label}>
        {links.map(l => <a key={l.href} href={l.href} aria-current={l.href === current ? 'page' : undefined} onClick={e => onLink?.(l.href, e)}>{l.label}</a>)}
      </nav>
    </header>
  );
}
