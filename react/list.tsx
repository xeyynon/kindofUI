// List and divider, from kindofui: https://kindofui.suryapratik.dev/patterns/list
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './list.css';

export type ListItem = {
  id: string | number;
  /** The part that people look for, for example a time. It stands in the same place in each row. */
  lead?: ReactNode;
  text: ReactNode;
  note?: ReactNode;
};
export type ListGroup = { id: string | number; title: ReactNode; items: readonly ListItem[]; /** Shows when the group has no items. */ empty?: ReactNode };

export type GroupedListProps = Omit<ComponentProps<'div'>, 'children'> & {
  groups: readonly ListGroup[];
  /** A thin line after each item too. It helps when the rows are long. */
  lines?: boolean;
};

/** Groups of items, with a divider between the groups. */
export function GroupedList({ groups, lines = false, className = '', ...rest }: GroupedListProps) {
  const id = useId();
  return (
    <div {...rest} className={`kui-list ${lines ? 'lines' : ''} ${className}`.trim()}>
      {groups.map((g, n) => (
        <div key={g.id}>
          {n > 0 && <hr />}
          <b className="d" id={`${id}-${g.id}`}>{g.title}</b>
          {g.items.length ? (
            <ul aria-labelledby={`${id}-${g.id}`}>
              {g.items.map(i => <li key={i.id}><span className="lead">{i.lead}</span><span>{i.text}{i.note && <small>{i.note}</small>}</span></li>)}
            </ul>
          ) : g.empty && <p>{g.empty}</p>}
        </div>
      ))}
    </div>
  );
}
