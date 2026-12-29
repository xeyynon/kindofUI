// Search-first navigation, from kindofui: https://kindofui.suryapratik.dev/patterns/searchfirst
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './searchfirst.css';

export type SearchPlace = { id: string | number; name: string; /** What it is, for example "Recipe". */ kind?: ReactNode };

export type SearchHomeProps = Omit<ComponentProps<'div'>, 'children' | 'onSubmit'> & {
  /** The name of the site. */
  brand?: ReactNode;
  /** The name of the field, for a screen reader. */
  label: string;
  placeholder?: string;
  /** The text in the field. */
  query: string;
  onQueryChange: (query: string) => void;
  /** What you found for the text, or what is popular while the field is empty. */
  places: readonly SearchPlace[];
  /** Stands above the list, for example "Trending". */
  listTitle?: ReactNode;
  /** Runs when somebody chooses a place. */
  onOpen: (place: SearchPlace) => void;
  /** Words that people looked for before. A press puts the word in the field. */
  recent?: { title: ReactNode; words: readonly string[] };
  /** Shows when nothing is found. */
  empty?: ReactNode;
  /** The text for the status line that the eye does not see: how many places are found. */
  countText?: (count: number) => string;
};

/** A large search box as the start of a site. Down Arrow and Up Arrow go through the list, and Enter opens a place. */
export function SearchHome({ brand, label, placeholder, query, onQueryChange, places, listTitle, onOpen, recent, empty, countText = n => n === 1 ? '1 result' : `${n} results`, className = '', ...rest }: SearchHomeProps) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [mark, setMark] = useState(-1);
  const at = Math.min(mark, places.length - 1);
  const marked = places[at];

  const write = (text: string) => { setMark(-1); onQueryChange(text); };
  const onKeyDown = (e: KeyboardEvent) => {
    const n = places.length;
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && n) { e.preventDefault(); setMark(e.key === 'ArrowDown' ? (at + 1) % n : (at <= 0 ? n : at) - 1); }
    else if (e.key === 'Enter' && marked) { e.preventDefault(); onOpen(marked); }
    else if (e.key === 'Escape' && (query || at >= 0)) { e.preventDefault(); write(''); }
  };

  return (
    <div {...rest} className={`kui-searchfirst ${className}`.trim()}>
      {brand && <b className="lg">{brand}</b>}
      <div className="sb">
        <span aria-hidden="true">⌕</span>
        <input ref={field} role="combobox" aria-label={label} aria-autocomplete="list" aria-expanded={places.length > 0} aria-controls={`${id}-l`} aria-activedescendant={marked ? `${id}-${at}` : undefined}
          placeholder={placeholder} autoComplete="off" value={query} onChange={e => write(e.target.value)} onKeyDown={onKeyDown} />
      </div>
      {recent && recent.words.length > 0 && (
        <div className="rc" role="group" aria-labelledby={`${id}-r`}>
          <small id={`${id}-r`}>{recent.title}</small>
          {recent.words.map(w => <button key={w} type="button" onClick={() => { write(w); field.current?.focus(); }}>{w}</button>)}
        </div>
      )}
      <div className="list">
        {listTitle && places.length > 0 && <small>{listTitle}</small>}
        <ul id={`${id}-l`} role="listbox" aria-label={label} hidden={!places.length}>
          {places.map((p, i) => (
            <li key={p.id} id={`${id}-${i}`} role="option" aria-selected={i === at} onMouseDown={e => e.preventDefault()} onClick={() => onOpen(p)}><b>{p.name}</b>{p.kind && <span>{p.kind}</span>}</li>
          ))}
        </ul>
        <div role="status">{places.length ? query.trim() && <span className="vh">{countText(places.length)}</span> : empty}</div>
      </div>
    </div>
  );
}
