// Autocomplete, from kindofui: https://kindofui.suryapratik.dev/patterns/autocomplete
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './autocomplete.css';

export type AutocompleteOption = { value: string; /** Small text on the right. */ note?: string };

/** The other attributes of an <input> work here too: name, required, placeholder, ref. */
export type AutocompleteProps = Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'onSelect' | 'list'> & {
  label: ReactNode;
  options: readonly AutocompleteOption[];
  /** The text in the field. Leave it out, and the component keeps it itself. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (text: string) => void;
  /** Runs when the person picks an option from the list. */
  onPick?: (option: AutocompleteOption) => void;
  /** Shows when nothing fits. */
  empty?: string;
  /** The text for the status line that the eye does not see: how many options are in the list. */
  countText?: (count: number) => string;
  /** The name of the list, for a screen reader. */
  listLabel?: string;
  hint?: ReactNode;
};

/** The focus stays in the field. aria-activedescendant tells a screen reader which option is marked. */
export function Autocomplete({ label, options, value, defaultValue = '', onValueChange, onPick, empty = 'Nothing found. Check the spelling.', countText = n => n === 1 ? '1 suggestion' : `${n} suggestions`, listLabel = 'Suggestions', hint, id, className = '', ...rest }: AutocompleteProps) {
  const own = useId();
  const field = id ?? own;
  const [text, setText] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [mark, setMark] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  const now = value ?? text;
  const q = now.trim().toLowerCase();
  const at = (o: AutocompleteOption) => o.value.toLowerCase().indexOf(q);
  const found = q ? options.filter(o => at(o) >= 0).sort((a, b) => at(a) - at(b)) : [];
  const shown = open && q !== '';
  const marked = shown ? found[mark] : undefined;

  useEffect(() => {
    if (marked) list.current?.children[mark]?.scrollIntoView({ block: 'nearest' });
  }, [marked, mark]);

  const write = (next: string) => {
    if (value === undefined) setText(next);
    onValueChange?.(next);
  };
  const pick = (option: AutocompleteOption) => { write(option.value); setOpen(false); onPick?.(option); };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    rest.onKeyDown?.(e);
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && found.length) {
      e.preventDefault();
      if (!shown) setOpen(true);
      else setMark((mark + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % found.length);
    } else if (e.key === 'Enter' && marked) { e.preventDefault(); pick(marked); }
    else if (e.key === 'Escape' && shown) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
  };

  return (
    <div className={`kui-autocomplete ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      <div>
        <input {...rest} id={field} value={now} autoComplete="off" role="combobox" aria-autocomplete="list" aria-expanded={shown} aria-controls={`${field}-list`}
          aria-activedescendant={marked ? `${field}-${mark}` : undefined} onKeyDown={onKeyDown}
          onChange={e => { write(e.target.value); setMark(0); setOpen(true); }} onBlur={e => { setOpen(false); rest.onBlur?.(e); }} />
        {/* A press on the list must not take the focus out of the field. */}
        <ul ref={list} id={`${field}-list`} role="listbox" aria-label={listLabel} hidden={!shown} onMouseDown={e => e.preventDefault()}>
          {found.map((o, i) => {
            const s = at(o);
            return (
              <li key={o.value} role="option" id={`${field}-${i}`} aria-selected={i === mark} className={i === mark ? 'on' : undefined} onClick={() => pick(o)}>
                <b>{o.value.slice(0, s)}<mark>{o.value.slice(s, s + q.length)}</mark>{o.value.slice(s + q.length)}</b>
                {o.note && <span>{o.note}</span>}
              </li>
            );
          })}
          {!found.length && <li role="option" aria-disabled="true" aria-selected="false">{empty}</li>}
        </ul>
      </div>
      <span className="vh" role="status">{shown && (found.length ? countText(found.length) : empty)}</span>
      {hint && <small>{hint}</small>}
    </div>
  );
}
