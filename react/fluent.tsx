// Fluent (Windows style), from kindofui: https://kindofui.vercel.app/patterns/fluent
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './fluent.css';

export type FluentPageProps = Omit<ComponentProps<'div'>, 'title'> & {
  links: readonly { label: ReactNode; href: string }[];
  /** The href of the page that is open now. */
  current?: string;
  navLabel?: string;
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** The links on the left, with a blue mark at the open page. Put <FluentCard> in it. */
export function FluentPage({ links, current, navLabel = 'Settings', title, titleAs: Title = 'h2', className = '', children, ...rest }: FluentPageProps) {
  return (
    <div {...rest} className={`kui-fluent ${className}`.trim()}>
      <nav className="nv" aria-label={navLabel}>{links.map(l => <a key={l.href} href={l.href} aria-current={l.href === current ? 'page' : undefined}><span className={l.href === current ? 'on' : undefined}>{l.label}</span></a>)}</nav>
      <div className="mn"><Title className="ti">{title}</Title>{children}</div>
    </div>
  );
}

export type FluentCardProps = Omit<ComponentProps<'div'>, 'title'> & { title: ReactNode; text?: ReactNode };

/** One setting. The children are its control, on the right. */
export function FluentCard({ title, text, className = '', children, ...rest }: FluentCardProps) {
  return <div {...rest} className={`fc ${className}`.trim()}><span>{title}{text && <small>{text}</small>}</span>{children}</div>;
}

export type FluentSwitchProps = Omit<ComponentProps<'button'>, 'aria-pressed' | 'children'> & {
  label: string;
  /** Leave it out, and the switch keeps its own state. */
  on?: boolean;
  defaultOn?: boolean;
  onChangeOn?: (on: boolean) => void;
};

export function FluentSwitch({ label, on, defaultOn = false, onChangeOn, onClick, className = '', ...rest }: FluentSwitchProps) {
  const [own, setOwn] = useState(defaultOn);
  const now = on ?? own;

  return (
    <button type="button" {...rest} className={`fsw ${className}`.trim()} aria-label={label} aria-pressed={now}
      onClick={e => { onClick?.(e); if (e.defaultPrevented) return; if (on === undefined) setOwn(!now); onChangeOn?.(!now); }} />
  );
}
