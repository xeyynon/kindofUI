// Hero + sections, from kindofui: https://kindofui.suryapratik.dev/patterns/hero
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './hero.css';

export type HeroProps = Omit<ComponentProps<'div'>, 'title'> & {
  brand: ReactNode;
  links?: readonly { label: string; href: string }[];
  navLabel?: string;
  title: ReactNode;
  /** h2 when the page has another main heading. */
  titleAs?: 'h1' | 'h2';
  text?: ReactNode;
  /** One button or link: the main thing to do. */
  action?: ReactNode;
};

/** The top of a page: name, links, one promise, one action. The children are a row of <Feature>. */
export function Hero({ brand, links = [], navLabel = 'Main', title, titleAs: Title = 'h1', text, action, className = '', children, ...rest }: HeroProps) {
  return (
    <div {...rest} className={`kui-hero ${className}`.trim()}>
      <div className="nav">
        <b>{brand}</b>
        {links.length > 0 && <nav aria-label={navLabel}><span>{links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}</span></nav>}
      </div>
      <div className="h">
        <Title className="ti"><b>{title}</b></Title>
        {text && <p>{text}</p>}
        {action}
      </div>
      {children && <div className="feat">{children}</div>}
    </div>
  );
}

export type FeatureProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  /** One level under the title of the hero. */
  titleAs?: 'h2' | 'h3';
};

export function Feature({ title, titleAs: Title = 'h2', className = '', children, ...rest }: FeatureProps) {
  return <div {...rest} className={`bx ${className}`.trim()}><Title className="ti"><b>{title}</b></Title>{children}</div>;
}
