// Tree view, from kindofui: https://kindofui.suryapratik.dev/patterns/treeview
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './treeview.css';

const TEXTS = {
  loading: 'Loading…', empty: 'This folder is empty',
  /** These three are said under the tree. */
  opening: (folder: string) => `Loading ${folder}…`, loaded: (count: number, folder: string) => `${count} files in ${folder}.`, failed: (folder: string) => `${folder} did not load. Try again.`
};

export type TreeItem = {
  id: string;
  label: string;
  /** A folder has this list. It can be empty. */
  children?: readonly TreeItem[];
  /** A folder that gets its items when it opens for the first time. */
  load?: () => Promise<readonly TreeItem[]>;
};

export type TreeViewProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  label: ReactNode;
  items: readonly TreeItem[];
  /** The id of the open file. Leave it out, and the component keeps it itself. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string, item: TreeItem) => void;
  /** The ids of the folders that are open at the start. */
  defaultOpen?: readonly string[];
  /** Text under the tree, for example the name of the open file. */
  note?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

type Row = { item: TreeItem; parent?: TreeItem };

/** One Tab stop. Arrow keys, Home, End, * and letters move, Enter opens a file or a folder. */
export function TreeView({ label, items, value, defaultValue = null, onValueChange, defaultOpen = [], note, texts, className = '', ...rest }: TreeViewProps) {
  const words = { ...TEXTS, ...texts };
  const id = useId();
  const tree = useRef<HTMLUListElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(defaultOpen));
  const [loaded, setLoaded] = useState<Readonly<Record<string, readonly TreeItem[]>>>({});
  const [loading, setLoading] = useState<ReadonlySet<string>>(() => new Set());
  const [message, setMessage] = useState('');
  const [focused, setFocused] = useState<string | null>(null);
  const typed = useRef({ text: '', at: 0 });
  const here = useRef(true);
  useEffect(() => { here.current = true; return () => { here.current = false; }; }, []);

  const now = value === undefined ? own : value;
  const isFolder = (i: TreeItem) => i.children !== undefined || i.load !== undefined;
  const inside = (i: TreeItem) => loaded[i.id] ?? i.children ?? [];

  // The rows that are in view, from top to bottom.
  const rows: Row[] = [];
  const walk = (list: readonly TreeItem[], parent?: TreeItem) => list.forEach(item => { rows.push({ item, parent }); if (open.has(item.id)) walk(inside(item), item); });
  walk(items);

  // The Tab key lands on the item that has the focus, else on the open file or the closed folder that holds it.
  const holder = (list: readonly TreeItem[]): string | undefined => {
    for (const i of list) {
      if (i.id === now) return i.id;
      const found = holder(inside(i));
      if (found) return open.has(i.id) ? found : i.id;
    }
    return undefined;
  };
  const stop = rows.some(r => r.item.id === focused) ? focused : holder(items) ?? rows[0]?.item.id;

  const focus = (item?: TreeItem) => { if (item) tree.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(item.id)}"]`)?.focus(); };

  const load = async (item: TreeItem) => {
    if (!item.load || loaded[item.id] || loading.has(item.id)) return;
    setLoading(s => new Set(s).add(item.id));
    setMessage(words.opening(item.label));
    const list = await item.load().catch(() => null);
    if (!here.current) return;
    setLoading(s => { const next = new Set(s); next.delete(item.id); return next; });
    if (list) { setLoaded(l => ({ ...l, [item.id]: list })); setMessage(words.loaded(list.length, item.label)); }
    else { setOpen(s => { const next = new Set(s); next.delete(item.id); return next; }); setMessage(words.failed(item.label)); }
  };
  const fold = (list: readonly TreeItem[], show: boolean) => {
    setMessage('');
    setOpen(s => { const next = new Set(s); list.forEach(i => { if (show) next.add(i.id); else next.delete(i.id); }); return next; });
    if (show) list.forEach(i => { void load(i); });
  };
  const act = (item: TreeItem) => {
    if (isFolder(item)) { fold([item], !open.has(item.id)); return; }
    setMessage('');
    if (value === undefined) setOwn(item.id);
    onValueChange?.(item.id, item);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const i = rows.findIndex(r => r.item.id === stop), row = rows[i];
    if (!row) return;
    const { item, parent } = row, isOpen = open.has(item.id), rtl = getComputedStyle(e.currentTarget).direction === 'rtl';   // the arrows follow the direction of the page
    if (e.key === 'ArrowDown') focus(rows[i + 1]?.item);
    else if (e.key === 'ArrowUp') focus(rows[i - 1]?.item);
    else if (e.key === 'Home') focus(rows[0]?.item);
    else if (e.key === 'End') focus(rows.at(-1)?.item);
    else if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) { if (isFolder(item)) { if (isOpen) focus(inside(item)[0]); else fold([item], true); } }
    else if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) { if (isOpen) fold([item], false); else focus(parent); }
    else if (e.key === 'Enter' || e.key === ' ') act(item);
    else if (e.key === '*') fold((parent ? inside(parent) : items).filter(isFolder), true);
    else if (e.key.length === 1) {
      // Letters that follow each other quickly make one word.
      const t = typed.current, fresh = e.timeStamp - t.at > 600;
      typed.current = { text: (fresh ? '' : t.text) + e.key.toLowerCase(), at: e.timeStamp };
      const from = typed.current.text.length > 1 ? i : i + 1;
      focus([...rows.slice(from), ...rows.slice(0, from)].find(r => r.item.label.toLowerCase().startsWith(typed.current.text))?.item);
    } else return;
    e.preventDefault(); e.stopPropagation();
  };

  const branch = (list: readonly TreeItem[], level: number) => list.map((item, i) => {
    const folder = isFolder(item), isOpen = open.has(item.id);
    return (
      <li key={item.id} role="treeitem" data-id={item.id} tabIndex={item.id === stop ? 0 : -1} aria-level={level} aria-setsize={list.length} aria-posinset={i + 1}
        aria-expanded={folder ? isOpen : undefined} aria-selected={folder ? undefined : item.id === now} aria-busy={loading.has(item.id) || undefined}
        onFocus={e => { if (e.target === e.currentTarget) setFocused(item.id); }}>
        <span className="r" onClick={e => { e.currentTarget.parentElement?.focus(); act(item); }}>{item.label}</span>
        {folder && isOpen && (
          <ul role="group">
            {inside(item).length ? branch(inside(item), level + 1)
              : <li role="treeitem" aria-disabled="true" aria-selected="false" aria-level={level + 1}><span className="r">{loading.has(item.id) ? words.loading : words.empty}</span></li>}
          </ul>
        )}
      </li>
    );
  });

  return (
    <div {...rest} className={`kui-treeview ${className}`.trim()}>
      <b className="hd" id={id}>{label}</b>
      <ul ref={tree} className="tv" role="tree" aria-labelledby={id} onKeyDown={onKeyDown} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(null); }}>
        {branch(items, 1)}
      </ul>
      <p className="st" role="status">{message || note}</p>
    </div>
  );
}
