// Tag input, from kindofui: https://kindofui.suryapratik.dev/patterns/taginput
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './taginput.css';

const TEXTS = {
  remove: (tag: string) => `Remove ${tag}`, added: (tag: string) => `${tag} added.`, removed: (tag: string) => `${tag} removed.`,
  /** When the tag is already in the list. */
  twice: (tag: string) => `${tag} is already there.`
};

/** The other attributes of an <input> work here too: name, placeholder. */
export type TagInputProps = Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'ref'> & {
  label: ReactNode;
  /** Leave it out, and the component keeps the tags itself. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (tags: string[]) => void;
  hint?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Enter or a comma adds a tag. Backspace in the empty field removes the last one. */
export function TagInput({ label, value, defaultValue = [], onValueChange, hint, texts, id, className = '', ...rest }: TagInputProps) {
  const words = { ...TEXTS, ...texts };
  const own = useId();
  const field = id ?? own;
  const [kept, setKept] = useState(defaultValue);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const [twice, setTwice] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const tags = value ?? kept;

  // A tag that is already there shows for a moment.
  useEffect(() => {
    if (!twice) return;
    const timer = setTimeout(() => setTwice(''), 900);
    return () => clearTimeout(timer);
  }, [twice]);

  const set = (next: string[]) => {
    if (value === undefined) setKept(next);
    onValueChange?.(next);
  };
  const add = (typed: string[]) => {
    const next = [...tags];
    for (const word of typed.map(w => w.trim()).filter(Boolean)) {
      const there = next.find(t => t.toLowerCase() === word.toLowerCase());
      if (there) { setTwice(there); setMessage(words.twice(there)); }
      else { next.push(word); setMessage(words.added(word)); }
    }
    if (next.length > tags.length) set(next);
  };
  const remove = (tag: string) => { set(tags.filter(t => t !== tag)); setMessage(words.removed(tag)); };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    rest.onKeyDown?.(e);
    if (e.nativeEvent.isComposing) return;
    const last = tags.at(-1);
    if (e.key === 'Enter') { e.preventDefault(); add([text]); setText(''); }
    else if (e.key === 'Backspace' && !text && last) remove(last);
  };
  const write = (next: string) => {
    if (next.includes(',')) { add(next.split(',')); setText(''); } else setText(next);
  };

  return (
    <div className={`kui-taginput ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      <div className="box" onClick={e => { if (e.target === e.currentTarget) input.current?.focus(); }}>
        <ul>
          {tags.map(t => (
            <li key={t} className={t === twice ? 'dup' : undefined}>
              <span>{t}</span>
              <button type="button" aria-label={words.remove(t)} onClick={() => { remove(t); input.current?.focus(); }}>×</button>
            </li>
          ))}
        </ul>
        <input {...rest} ref={input} id={field} value={text} autoComplete="off" aria-describedby={hint ? `${field}-h` : undefined} onChange={e => write(e.target.value)} onKeyDown={onKeyDown} />
      </div>
      {hint && <p className="h" id={`${field}-h`}>{hint}</p>}
      <p className="st" role="status">{message}</p>
    </div>
  );
}
