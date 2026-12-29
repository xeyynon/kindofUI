// Optimistic UI, from kindofui: https://kindofui.suryapratik.dev/patterns/optimistic
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import './optimistic.css';

export type OptimisticItem = { id: string; text: string };

const TEXTS = { saving: 'Saving…', saved: 'Saved ✓', failed: 'Not saved', retry: 'Retry' };

export type OptimisticListProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the field. */
  label: string;
  /** The name of the list, for a screen reader. */
  listLabel: string;
  addLabel: string;
  /** The items that your server has now. */
  defaultItems?: readonly OptimisticItem[];
  /** Saves one item. When the promise fails, the item stays and gets a Retry button. */
  onSave: (item: OptimisticItem) => Promise<void>;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A new item shows at once and saves in the background. */
export function OptimisticList({ label, listLabel, addLabel, defaultItems = [], onSave, texts, className = '', ...rest }: OptimisticListProps) {
  const t = { ...TEXTS, ...texts };
  const [items, setItems] = useState<readonly (OptimisticItem & { state: 'saving' | 'saved' | 'failed' })[]>(() => defaultItems.map(x => ({ ...x, state: 'saved' as const })));
  const [text, setText] = useState('');

  const save = async (item: OptimisticItem) => {
    const mark = (state: 'saving' | 'saved' | 'failed') => setItems(all => all.map(x => x.id === item.id ? { ...x, state } : x));
    mark('saving');
    try { await onSave({ id: item.id, text: item.text }); mark('saved'); } catch { mark('failed'); }
  };

  const add = () => {
    if (!text.trim()) return;
    const item = { id: crypto.randomUUID(), text: text.trim() };
    setItems(all => [{ ...item, state: 'saving' }, ...all]);
    setText('');
    void save(item);
  };

  return (
    <div {...rest} className={`kui-optimistic ${className}`.trim()}>
      <form onSubmit={e => { e.preventDefault(); add(); }}>
        <input value={text} aria-label={label} placeholder={label} autoComplete="off" onChange={e => setText(e.target.value)} />
        <button>{addLabel}</button>
      </form>
      <ul aria-label={listLabel} aria-live="polite">
        {items.map(x => (
          <li key={x.id} tabIndex={-1} className={x.state === 'saving' ? 'pend' : x.state === 'failed' ? 'err' : undefined}>
            <span>{x.text}</span>
            <em>{x.state === 'saved' ? t.saved : x.state === 'saving' ? t.saving : <>{t.failed}<button type="button" aria-label={`${t.retry}: ${x.text}`} onClick={e => { e.currentTarget.closest('li')?.focus(); void save(x); }}>{t.retry}</button></>}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
