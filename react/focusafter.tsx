// Focus after actions, from kindofui: https://kindofui.vercel.app/patterns/focusafter
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef } from 'react';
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
};

/** A list with a Delete button on each line. After a delete, the focus goes to the next Delete button and not to the top of the page. */
export function DeletableList({ items, onDelete, deleteLabel = 'Delete', empty = 'Nothing is left.', className = '', ...rest }: DeletableListProps) {
  const box = useRef<HTMLDivElement>(null);
  const deleted = useRef<{ id: string; at: number } | null>(null);

  useEffect(() => {
    const was = deleted.current;
    if (!was || items.some(x => x.id === was.id)) return;
    deleted.current = null;
    // A person who went to another place in the meantime stays there.
    if (document.activeElement !== document.body && !box.current?.contains(document.activeElement)) return;
    const buttons = box.current?.querySelectorAll<HTMLElement>('li button');
    (buttons?.[Math.min(was.at, buttons.length - 1)] ?? box.current?.querySelector<HTMLElement>('.none'))?.focus();
  }, [items]);

  return (
    <div {...rest} ref={box} className={`kui-focusafter ${className}`.trim()}>
      {items.length === 0 ? <p className="none" tabIndex={-1}>{empty}</p> : (
        <ul role="list">
          {items.map((x, at) => (
            <li key={x.id}>
              <span>{x.name}</span>
              {/* The second press of a double click must not delete the next line. */}
              <button type="button" className="ghost" aria-label={`${deleteLabel} ${x.name}`} onClick={e => { if (e.detail > 1) return; deleted.current = { id: x.id, at }; onDelete(x); }}>{deleteLabel}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
