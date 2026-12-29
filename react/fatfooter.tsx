// Fat footer, from kindofui: https://kindofui.suryapratik.dev/patterns/fatfooter
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './fatfooter.css';

export type FooterLink = { label: ReactNode; href: string };

export type FatFooterProps = Omit<ComponentProps<'footer'>, 'children'> & {
  brand: ReactNode;
  text?: ReactNode;
  groups: readonly { title: string; links: readonly FooterLink[] }[];
  /** The box for a newsletter. onJoin returns what to say after it, for example "Check your email." */
  newsletter?: { label: string; button: string; onJoin: (email: string) => string | Promise<string> };
  /** The line at the bottom, for example "© 2026 Brewly". */
  legal: ReactNode;
  legalLinks?: readonly FooterLink[];
  /** Runs before a link opens. With a router: call e.preventDefault() and go to the address yourself. */
  onLink?: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
};

export function FatFooter({ brand, text, groups, newsletter, legal, legalLinks = [], onLink, className = '', ...rest }: FatFooterProps) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [said, setSaid] = useState('');
  const link = (l: FooterLink) => <a key={l.href} href={l.href} onClick={e => onLink?.(l.href, e)}>{l.label}</a>;

  return (
    <footer {...rest} className={`kui-fatfooter ${className}`.trim()}>
      <div className="cols5">
        <div className="brand">
          <b>{brand}</b>
          {text && <p>{text}</p>}
          {newsletter && (
            <form onSubmit={async e => { e.preventDefault(); setSaid(await newsletter.onJoin(email)); setEmail(''); }}>
              <input type="email" required value={email} placeholder={newsletter.label} aria-label={newsletter.label} autoComplete="email" onChange={e => setEmail(e.target.value)} />
              <button>{newsletter.button}</button>
            </form>
          )}
          {newsletter && <span role="status">{said}</span>}
        </div>
        {groups.map((g, i) => (
          <nav key={g.title} aria-labelledby={`${id}-${i}`}><h2 id={`${id}-${i}`}>{g.title}</h2><ul role="list">{g.links.map(l => <li key={l.href}>{link(l)}</li>)}</ul></nav>
        ))}
      </div>
      <div className="legal"><span>{legal}</span>{legalLinks.length > 0 && <span>{legalLinks.map(link)}</span>}</div>
    </footer>
  );
}
