// Jakob's law, from kindofui: https://kindofui.suryapratik.dev/patterns/jakob
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './jakob.css';

export type StoreHeaderProps = Omit<ComponentProps<'header'>, 'children'> & {
  /** The name or the logo of the store. */
  brand: ReactNode;
  homeHref?: string;
  /** Runs when a person presses Enter in the search field. */
  onSearch: (text: string) => void;
  searchLabel?: string;
  cartHref: string;
  /** How many things are in the cart. */
  cartCount: number;
  cartLabel?: string;
};

/** The header that people know from other stores: the logo on the left, search in the middle, the cart on the right. */
export function StoreHeader({ brand, homeHref = '/', onSearch, searchLabel = 'Search products', cartHref, cartCount, cartLabel = 'Cart', className = '', ...rest }: StoreHeaderProps) {
  return (
    <header {...rest} className={`kui-jakob sh2 ${className}`.trim()}>
      <b><a href={homeHref}>{brand}</a></b>
      <form role="search" onSubmit={e => { e.preventDefault(); onSearch(String(new FormData(e.currentTarget).get('q') ?? '').trim()); }}>
        <input className="srch" type="search" name="q" aria-label={searchLabel} placeholder={searchLabel} />
      </form>
      <a className="cart" href={cartHref}>{cartLabel} ({cartCount})</a>
    </header>
  );
}
