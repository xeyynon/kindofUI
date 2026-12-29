// Hamburger menu, from kindofui: https://kindofui.suryapratik.dev/patterns/hamburger
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './hamburger.css';

export type HamburgerMenuProps = ComponentProps<'div'> & {
  brand: ReactNode;
  links: readonly { label: ReactNode; href: string }[];
  /** The names of the button and of the list of links, for a screen reader. */
  menuLabel?: string;
  navLabel?: string;
  /** The address of the page that is open. */
  current?: string;
  /** Runs before a link opens. With a router: call e.preventDefault() and go to the address yourself. */
  onLink?: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
  /** The page under the bar. The menu covers it. */
  children?: ReactNode;
};

export function HamburgerMenu({ brand, links, menuLabel = 'Menu', navLabel = 'Site', current, onLink, children, className = '', ...rest }: HamburgerMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); button.current?.focus(); };

  return (
    <div {...rest} className={`kui-hamburger ${open ? 'open' : ''} ${className}`.trim()}
      onKeyDown={e => { if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); close(); } }}>
      <div className="top">
        <button ref={button} type="button" className="hb" aria-label={menuLabel} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><i /><i /><i /></button>
        <b>{brand}</b>
        <span className="end" />
      </div>
      {children}
      <nav className="drawer" id={id} aria-label={navLabel}>
        {links.map(l => <a key={l.href} href={l.href} aria-current={l.href === current ? 'page' : undefined} onClick={e => { onLink?.(l.href, e); close(); }}>{l.label}</a>)}
      </nav>
    </div>
  );
}
