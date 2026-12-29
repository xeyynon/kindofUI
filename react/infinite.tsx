// Infinite scroll vs pagination, from kindofui: https://kindofui.suryapratik.dev/patterns/infinite
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './infinite.css';

export type InfiniteListProps<T> = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the list, for a screen reader. */
  label: string;
  items: readonly T[];
  itemKey: (item: T) => string | number;
  /** How many items there are in all, when you know it. */
  total?: number;
  children: (item: T) => ReactNode;
  /** Loads the next items. It runs when the end of the list is near. */
  onMore: () => void;
  /** Set it while the next items load, so that onMore does not run twice. */
  loading?: boolean;
  /** There are no more items. */
  end?: boolean;
  /** The line under the list, for example "Loading…" or "All 60 notes are here". */
  note?: ReactNode;
};

/**
 * A list with its own scroll. Give it a height with style or a class.
 * Page Down and Page Up go to the next and the previous item. Control and End leave the list: the next Tab stop is then the one after it.
 */
export function InfiniteList<T>({ label, items, itemKey, total = -1, children, onMore, loading = false, end = false, note, className = '', ...rest }: InfiniteListProps<T>) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLDivElement>(null);
  const out = useRef<HTMLSpanElement>(null);
  // The one item that Tab stops at.
  const [at, setAt] = useState(0);
  const more = useRef(onMore);
  useEffect(() => { more.current = onMore; });

  // Looks again after each load, so a tall list fills up.
  useEffect(() => {
    if (loading || end || !last.current) return;
    const watch = new IntersectionObserver(seen => { if (seen.some(s => s.isIntersecting)) more.current(); }, { root: box.current, rootMargin: '20px' });
    watch.observe(last.current);
    return () => watch.disconnect();
  }, [loading, end, items.length]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const now = e.target instanceof HTMLElement ? e.target.closest('[role="article"]') : null;
    const move = { PageDown: now?.nextElementSibling, PageUp: now?.previousElementSibling }[e.key];
    if (e.key === 'PageDown' || e.key === 'PageUp') { e.preventDefault(); if (move instanceof HTMLElement && move.role === 'article') move.focus(); }
    else if (e.key === 'End' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); out.current?.focus(); }
  };

  return (
    <div {...rest} className={`kui-infinite col ${className}`.trim()}>
      <div ref={box} className="feed" role="feed" aria-label={label} aria-busy={loading} onKeyDown={onKeyDown}>
        {items.map((x, i) => (
          <div key={itemKey(x)} className="it" role="article" aria-labelledby={`${id}-${i}`} aria-posinset={i + 1} aria-setsize={total} tabIndex={i === Math.min(at, items.length - 1) ? 0 : -1} onFocus={() => setAt(i)}>
            <span id={`${id}-${i}`}>{children(x)}</span>
          </div>
        ))}
        <div ref={last} />
      </div>
      <span ref={out} className="ld" role="status" tabIndex={-1}>{note}</span>
    </div>
  );
}

const TEXTS = { previous: 'Previous page', next: 'Next page', page: (n: number) => `Page ${n}` };

export type PaginationProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** The name of the row of pages, for a screen reader. */
  label: string;
  /** The page that is open. The first one is 1. */
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Up to 7 pages show all numbers. With more pages, the first, the last and the ones near the open page show. */
export function Pagination({ label, page, pages, onPageChange, texts, className = '', ...rest }: PaginationProps) {
  const t = { ...TEXTS, ...texts };
  const all = Array.from({ length: pages }, (_, i) => i + 1);
  const shown = pages <= 7 ? all : all.filter(n => n === 1 || n === pages || Math.abs(n - page) <= 1 || (page <= 3 && n <= 4) || (page >= pages - 2 && n >= pages - 3));
  const go = (n: number) => { if (n >= 1 && n <= pages && n !== page) onPageChange(n); };

  return (
    <nav aria-label={label} {...rest} className={`kui-infinite pg ${className}`.trim()}>
      <button type="button" aria-label={t.previous} aria-disabled={page <= 1} onClick={() => go(page - 1)}>‹</button>
      {shown.map((n, i) => [
        i > 0 && n - (shown[i - 1] ?? n) > 1 && <span key={`gap${n}`}>…</span>,
        <button key={n} type="button" className={n === page ? 'on' : undefined} aria-label={t.page(n)} aria-current={n === page ? 'page' : undefined} onClick={() => go(n)}>{n}</button>
      ])}
      <button type="button" aria-label={t.next} aria-disabled={page >= pages} onClick={() => go(page + 1)}>›</button>
    </nav>
  );
}
