// Column view, from kindofui: https://kindofui.suryapratik.dev/patterns/columnview
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './columnview.css';

export type ColumnItem = {
  /** Different from the other ids in the same folder. */
  id: string;
  label: string;
  /** A folder has this list. It can be empty. */
  children?: readonly ColumnItem[];
  /** The line under the name of an open file, for example "1.1 MB, 3 November". */
  info?: ReactNode;
  /** Shows in place of the sheet of paper when the file is open. */
  preview?: ReactNode;
};

export type ColumnViewProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  /** The name of the whole part, for a screen reader. */
  label: string;
  /** The name of the first column, for a screen reader. The other columns have the name of their folder. */
  rootLabel: string;
  items: readonly ColumnItem[];
  /** The ids on the way to the open item, from left to right. Leave it out, and the component keeps it itself. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (path: string[]) => void;
  /** Writes the line at the bottom from the names on the way. */
  pathText?: (names: string[]) => ReactNode;
  /** What a screen reader says after the name of a folder. */
  folderLabel?: string;
  /** Shows in place of a column when a folder has no items. */
  empty?: ReactNode;
};

/** Each folder opens in a new column on the right. One Tab stop for each column. The up and down arrow keys move in a column, left and right between columns. */
export function ColumnView({ label, rootLabel, items, value, defaultValue = [], onValueChange, pathText = names => names.join(' / '), folderLabel = 'folder', empty = 'This folder is empty', className = '', ...rest }: ColumnViewProps) {
  const [own, setOwn] = useState(defaultValue);
  const box = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const now = value ?? own, place = now.join('\n');

  // The open items from left to right, and a column for the first level and for each open folder.
  const chosen: ColumnItem[] = [], columns = [{ name: rootLabel, list: items }];
  for (const id of now) {
    const item = columns.at(-1)?.list.find(x => x.id === id);
    if (!item) break;
    chosen.push(item);
    if (!item.children) break;
    columns.push({ name: item.label, list: item.children });
  }
  const last = chosen.at(-1), file = last?.children ? undefined : last;

  // The newest column comes into view after a choice, but not when the page opens.
  useEffect(() => { if (moved.current && box.current) box.current.scrollLeft = box.current.scrollWidth; }, [place]);

  const pick = (column: number, item: ColumnItem, row: Element | null | undefined) => {
    const next = [...chosen.slice(0, column).map(x => x.id), item.id];
    moved.current = true;
    if (row instanceof HTMLElement) {
      row.focus({ preventScroll: true });
      // Keep the item in view in its column, and do not scroll the page.
      const list = row.parentElement;
      if (list) list.scrollTop = Math.min(row.offsetTop - 5, Math.max(list.scrollTop, row.offsetTop + row.offsetHeight + 5 - list.clientHeight));
    }
    if (next.join('\n') === place) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  const onKeyDown = (e: KeyboardEvent, column: number, i: number) => {
    const list = columns[column]?.list ?? [], item = list[i];
    if (!item || e.ctrlKey || e.metaKey || e.altKey) return;
    const right = columns[column + 1]?.list ?? [], isOpen = chosen[column] === item;
    let to = column, at = i;
    if (e.key === 'ArrowDown') at = Math.min(i + 1, list.length - 1);
    else if (e.key === 'ArrowUp') at = Math.max(i - 1, 0);
    else if (e.key === 'Home') at = 0;
    else if (e.key === 'End') at = list.length - 1;
    else if (e.key === 'ArrowRight') { if (isOpen && right.length) { to = column + 1; at = Math.max(0, right.findIndex(x => x === chosen[to])); } }
    else if (e.key === 'ArrowLeft') { if (column) { to = column - 1; at = columns[to]?.list.findIndex(x => x === chosen[to]) ?? 0; } }
    else if (/^\S$/.test(e.key)) {
      const fits = [...list.keys()].map(k => (i + 1 + k) % list.length).find(k => list[k]?.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (fits === undefined) return;
      at = fits;
    } else if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    const next = columns[to]?.list[at];
    if (next && (next !== item || !isOpen)) pick(to, next, box.current?.children[to]?.children[at]);
  };

  return (
    <div {...rest} className={`kui-columnview ${className}`.trim()}>
      <div ref={box} className="cols" role="group" aria-label={label}>
        {columns.map((c, n) => c.list.length ? (
          <ul key={n} role="listbox" aria-label={c.name}>
            {c.list.map((x, i) => (
              <li key={x.id} role="option" aria-selected={x === chosen[n]} aria-description={x.children && folderLabel} className={x.children && 'dir'} tabIndex={(chosen[n] ? x === chosen[n] : i === 0) ? 0 : -1}
                onClick={e => pick(n, x, e.currentTarget)} onKeyDown={e => onKeyDown(e, n, i)}>{x.label}</li>
            ))}
          </ul>
        ) : <div key={n} className="inf"><p>{empty}</p></div>)}
        {file && (
          <div className="inf">
            {file.preview ?? <svg viewBox="0 0 44 54" aria-hidden="true"><path d="M3 2h26l12 12v38H3z" fill="#fff" stroke="#868e9c" strokeWidth="2" /><path d="M29 2v12h12" fill="none" stroke="#868e9c" strokeWidth="2" /></svg>}
            <b>{file.label}</b>{file.info && <p>{file.info}</p>}
          </div>
        )}
      </div>
      <p className="st" role="status">{pathText(chosen.map(x => x.label))}</p>
    </div>
  );
}
