// Focus after actions, from kindofui: https://kindofui.suryapratik.dev/patterns/focusafter
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './focusafter.css';

export type DeletableItem = { id: string; name: string };

export type DeletableListProps = Omit<ComponentProps<'div'>, 'children'> & {
  items: readonly DeletableItem[];
  /** Take the item out of your list here. It can take time: the focus moves when the item is gone. */
  onDelete: (item: DeletableItem) => void;
  deleteLabel?: string;
  /** Stands in the place of the list when nothing is left, and then gets the focus. */
  empty?: ReactNode;
  /** The text for the status line that the eye does not see. */
  deletedText?: (item: DeletableItem) => string;
};

/** A list with a Delete button on each line. After a delete, the focus goes to the next Delete button and not to the top of the page. */
export function DeletableList({ items, onDelete, deleteLabel = 'Delete', empty = 'Nothing is left.', deletedText = x => `${x.name} deleted`, className = '', ...rest }: DeletableListProps) {
  const box = useRef<HTMLDivElement>(null);
  const deleted = useRef<{ item: DeletableItem; at: number } | null>(null);
  const [said, setSaid] = useState('');

  useEffect(() => {
    const was = deleted.current;
    if (!was || items.some(x => x.id === was.item.id)) return;
    deleted.current = null;
    setSaid(deletedText(was.item));
    // A person who went to another place in the meantime stays there.
    if (document.activeElement !== document.body && !box.current?.contains(document.activeElement)) return;
    const buttons = box.current?.querySelectorAll<HTMLElement>('li button');
    (buttons?.[Math.min(was.at, buttons.length - 1)] ?? box.current?.querySelector<HTMLElement>('.none'))?.focus();
  }, [items, deletedText]);

  return (
    <div {...rest} ref={box} className={`kui-focusafter ${className}`.trim()}>
      {items.length === 0 ? <p className="none" tabIndex={-1}>{empty}</p> : (
        <ul role="list">
          {items.map((x, at) => (
            <li key={x.id}>
              <span>{x.name}</span>
              {/* The second press of a double click must not delete the next line. */}
              <button type="button" className="ghost" aria-label={`${deleteLabel} ${x.name}`} onClick={e => { if (e.detail > 1) return; deleted.current = { item: x, at }; onDelete(x); }}>{deleteLabel}</button>
            </li>
          ))}
        </ul>
      )}
      <span className="vh" role="status">{said}</span>
    </div>
  );
}
