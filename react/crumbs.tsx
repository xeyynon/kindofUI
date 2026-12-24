// Breadcrumbs, from kindofui: https://kindofui.vercel.app/patterns/crumbs
// SPDX-License-Identifier: MIT-0
import { Fragment } from 'react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './crumbs.css';

export type BreadcrumbsProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** The name of the trail, for a screen reader. */
  label?: string;
  /** From the top of the site to the page that is open. The last one needs no address. */
  items: readonly { label: ReactNode; href?: string }[];
  look?: 'slash' | 'chevron';
  /** Runs before a link opens. With a router: call e.preventDefault() and go to the address yourself. */
  onLink?: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
};

export function Breadcrumbs({ label = 'Breadcrumb', items, look = 'slash', onLink, className = '', ...rest }: BreadcrumbsProps) {
  const last = items.length - 1;
  return (
    <nav aria-label={label} {...rest} className={`kui-crumbs ${look === 'chevron' ? 'chev' : ''} ${className}`.trim()}>
      <ol>
        {items.map((x, i) => {
          const href = x.href;
          return (
            <Fragment key={i}>
              {i > 0 && look === 'slash' && <li aria-hidden="true">/</li>}
              <li className={i === last ? 'on' : undefined}>
                {href !== undefined && i < last ? <a href={href} onClick={e => onLink?.(href, e)}>{x.label}</a> : <span aria-current={i === last ? 'page' : undefined}>{x.label}</span>}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
