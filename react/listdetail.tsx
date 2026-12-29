// List-detail (master-detail), from kindofui: https://kindofui.suryapratik.dev/patterns/listdetail
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './listdetail.css';

export type ListItem = { id: string; title: ReactNode; text?: ReactNode };

export type ListDetailProps<T extends ListItem> = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  items: readonly T[];
  /** Draws the right side for the item that is open. */
  children: (item: T) => ReactNode;
  /** The id of the open item. Leave it out, and the component keeps it. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  listLabel?: string;
};

/** A list on the left. A press on a line shows its content on the right. The box is 290 pixels high: change that with style. */
export function ListDetail<T extends ListItem>({ items, children, value, defaultValue, onValueChange, listLabel = 'Items', className = '', ...rest }: ListDetailProps<T>) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.id);
  const id = useId();
  const now = value ?? own;
  const open = items.find(x => x.id === now) ?? items[0];

  const pick = (next: string) => {
    if (next === open?.id) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <div {...rest} className={`kui-listdetail ${className}`.trim()}>
      <ul aria-label={listLabel} role="list">
        {items.map(x => (
          <li key={x.id} className={x === open ? 'on' : undefined}>
            <button type="button" id={`${id}-${x.id}`} aria-current={x === open || undefined} onClick={() => pick(x.id)}><b>{x.title}</b>{x.text && <span>{x.text}</span>}</button>
          </li>
        ))}
      </ul>
      {open && <div className="dt" role="region" tabIndex={0} aria-labelledby={`${id}-${open.id}`}>{children(open)}</div>}
    </div>
  );
}
