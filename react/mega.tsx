// Mega menu, from kindofui: https://kindofui.suryapratik.dev/patterns/mega
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './mega.css';

export type MegaLink = { label: ReactNode; href: string };

export type MegaMenuProps = Omit<ComponentProps<'nav'>, 'children'> & {
  brand?: ReactNode;
  /** The button that shows and hides the panel. */
  label: ReactNode;
  groups: readonly { title: string; links: readonly MegaLink[] }[];
  /** A box on the right of the panel. */
  promo?: { title: ReactNode; link: MegaLink };
  /** Links next to the button. */
  links?: readonly MegaLink[];
  /** Runs before a link opens. With a router: call e.preventDefault() and go to the address yourself. */
  onLink?: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
};

/** The entries are links, so Tab reaches each one. Escape closes the panel. */
export function MegaMenu({ brand, label, groups, promo, links = [], onLink, className = '', ...rest }: MegaMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const link = ({ label: text, href }: MegaLink) => <a href={href} onClick={e => { onLink?.(href, e); if (open) { setOpen(false); button.current?.focus(); } }}>{text}</a>;

  return (
    <nav aria-label="Main" {...rest} className={`kui-mega ${className}`.trim()}
      onKeyDown={e => { if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); setOpen(false); button.current?.focus(); } }}>
      <div className="nv">
        {brand && <b>{brand}</b>}
        <button ref={button} type="button" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>{label}</button>
        {links.map(l => <span key={l.href}>{link(l)}</span>)}
      </div>
      {open && (
        <div className="panel" id={id}>
          {groups.map((g, i) => (
            <div key={g.title}>
              <h5 role="none" id={`${id}-${i}`}>{g.title}</h5>
              <ul aria-labelledby={`${id}-${i}`}>{g.links.map(l => <li key={l.href}>{link(l)}</li>)}</ul>
            </div>
          ))}
          {promo && <div className="promo"><b>{promo.title}</b>{link(promo.link)}</div>}
        </div>
      )}
    </nav>
  );
}
