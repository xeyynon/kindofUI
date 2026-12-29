// Link, from kindofui: https://kindofui.suryapratik.dev/patterns/link
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, MouseEvent } from 'react';
import './link.css';

/** All attributes of an <a> work here too: download, hrefLang, ref. */
export type LinkProps = ComponentProps<'a'> & {
  href: string;
  /** Opens in a new tab and says so in the text. */
  newTab?: boolean;
  /** The text that says so. */
  newTabText?: string;
};

export function Link({ href, newTab, newTabText = '(opens in a new tab)', onClick, className = '', children, ...rest }: LinkProps) {
  const press = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || newTab || !href.startsWith('#')) return;
    // A jump inside the page moves the focus too, so the next Tab starts from there.
    const goal = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!goal) return;
    if (!goal.hasAttribute('tabindex')) goal.tabIndex = -1;
    goal.focus({ preventScroll: true });
  };

  return (
    <a {...rest} href={href} className={`kui-link ${className}`.trim()} onClick={press} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}{newTab && ` ${newTabText}`}
    </a>
  );
}
