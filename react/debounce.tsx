// Search as you type, done right, from kindofui: https://kindofui.suryapratik.dev/patterns/debounce
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './debounce.css';

const TEXTS = {
  searching: 'Searching…',
  found: (n: number, text: string) => n === 0 ? `Nothing found for "${text}"` : `${n} ${n === 1 ? 'result' : 'results'} for "${text}"`,
  failed: 'The search did not work. Change the text to try again.'
};

export type SearchAsYouTypeProps<T> = Omit<ComponentProps<'div'>, 'children'> & {
  label: string;
  placeholder?: string;
  /** Finds the results. Give the signal to fetch, so that older requests stop. */
  search: (text: string, signal: AbortSignal) => Promise<readonly T[]>;
  /** Milliseconds without a new letter before the search starts. */
  wait?: number;
  itemKey: (item: T) => string | number;
  children: (item: T) => ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Waits for a pause before it searches, and never shows the results of older text. */
export function SearchAsYouType<T>({ label, placeholder, search, wait = 300, itemKey, children, texts, className = '', ...rest }: SearchAsYouTypeProps<T>) {
  const t = { ...TEXTS, ...texts };
  const listId = useId();
  const [text, setText] = useState('');
  const [result, setResult] = useState<{ text: string; items?: readonly T[] }>();
  const find = useRef(search);
  useEffect(() => { find.current = search; });
  const query = text.trim();

  useEffect(() => {
    if (!query) return;
    const stop = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const items = await find.current(query, stop.signal);
        if (!stop.signal.aborted) setResult({ text: query, items });
      } catch {
        if (!stop.signal.aborted) setResult({ text: query });
      }
    }, wait);
    return () => { clearTimeout(timer); stop.abort(); };
  }, [query, wait]);

  const fresh = result?.text === query;
  const items = query ? result?.items ?? [] : [];

  return (
    <div {...rest} className={`kui-debounce ${className}`.trim()}>
      <input type="search" aria-label={label} placeholder={placeholder} autoComplete="off" aria-controls={listId} value={text}
        onChange={e => { setText(e.target.value); if (!e.target.value.trim()) setResult(undefined); }} />
      <span className="shown" role="status">{!query ? '' : !fresh ? t.searching : result.items ? t.found(result.items.length, query) : t.failed}</span>
      <ul className="log" id={listId} aria-label={label} aria-busy={query !== '' && !fresh} hidden={!items.length}>
        {items.map(x => <li key={itemKey(x)}>{children(x)}</li>)}
      </ul>
    </div>
  );
}
