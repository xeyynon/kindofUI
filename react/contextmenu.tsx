// Context menu, from kindofui: https://kindofui.suryapratik.dev/patterns/contextmenu
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, MouseEvent, ReactNode, TouchEvent } from 'react';
import './contextmenu.css';

const TEXTS = { menu: (name: string) => `Actions for ${name}` };

export type MenuItem = { id: string; name: string; note?: ReactNode };
export type MenuAction<T extends MenuItem> = { label: string; onSelect: (item: T) => void; /** Red text, for an action that takes something away. */ danger?: boolean };

export type ContextMenuListProps<T extends MenuItem> = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the list for a screen reader, for example "Scans". */
  label: string;
  items: readonly T[];
  /** The same actions for each item. */
  actions: readonly MenuAction<T>[];
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

type Open = { id: string; x: number; y: number; last: boolean };

/** Each item has a menu. A right-click, a long press, the menu key, Shift and F10 or the button with three dots opens it. */
export function ContextMenuList<T extends MenuItem>({ label, items, actions, texts, className = '', ...rest }: ContextMenuListProps<T>) {
  const t = { ...TEXTS, ...texts }, [menu, setMenu] = useState<Open | null>(null), item = items.find(x => x.id === menu?.id);
  const root = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), hold = useRef(0), held = useRef<string>(undefined), order = useRef<string[]>([]);
  const dots = (id?: string) => [...root.current?.querySelectorAll<HTMLElement>('.mo') ?? []].find(b => b.dataset.id === id);
  const choices = () => [...box.current?.querySelectorAll('button') ?? []];
  const close = () => { const back = dots(menu?.id); setMenu(null); back?.focus(); };
  const under = (id: string, last = false) => { const d = dots(id), b = d?.getBoundingClientRect(); if (d && b) setMenu({ id, x: getComputedStyle(d).direction === 'rtl' ? b.left : b.right - 150, y: b.bottom + 2, last }); };

  // The menu stays inside the window. A press outside it closes it.
  useEffect(() => {
    const m = box.current;
    if (!menu || !m) return;
    const place = () => {
      const area = m.parentElement!.getBoundingClientRect();
      m.style.left = `${Math.max(8, Math.min(menu.x, document.documentElement.clientWidth - m.offsetWidth - 8)) - area.left}px`;
      m.style.top = `${Math.max(8, Math.min(menu.y, window.innerHeight - m.offsetHeight - 8)) - area.top}px`;
    };
    place();
    const list = m.querySelectorAll('button');
    list[menu.last ? list.length - 1 : 0]?.focus({ preventScroll: true });
    const press = (e: Event) => { const at = e.target as Element; if (!m.contains(at) && !at.closest('.kui-contextmenu [aria-expanded="true"]')) setMenu(null); };
    document.addEventListener('pointerdown', press);
    window.addEventListener('resize', place);
    return () => { document.removeEventListener('pointerdown', press); window.removeEventListener('resize', place); };
  }, [menu]);
  useEffect(() => () => clearTimeout(hold.current), []);

  // When the item with the focus goes away, the focus goes to the next one.
  useEffect(() => {
    const was = order.current, id = held.current, now = items.map(x => x.id);
    order.current = now;
    if (id === undefined || now.includes(id)) return;
    held.current = undefined;
    const i = was.indexOf(id), near = [...was.slice(i + 1), ...was.slice(0, Math.max(i, 0)).reverse()].find(x => now.includes(x));
    (dots(near) ?? root.current?.querySelector('ul'))?.focus();
  }, [items]);

  const row = (id: string) => ({
    onContextMenu: (e: MouseEvent) => { e.preventDefault(); clearTimeout(hold.current); if (e.clientX || e.clientY) setMenu({ id, x: e.clientX, y: e.clientY, last: false }); else under(id); },
    onTouchStart: (e: TouchEvent) => { const p = e.touches[0]; clearTimeout(hold.current); if (p && !(e.target as Element).closest('button')) { const x = p.clientX, y = p.clientY; hold.current = window.setTimeout(() => setMenu({ id, x, y, last: false }), 550); } },
    onTouchMove: () => clearTimeout(hold.current), onTouchEnd: () => clearTimeout(hold.current), onTouchCancel: () => clearTimeout(hold.current),
    onKeyDown: (e: KeyboardEvent) => { if (e.key === 'ContextMenu' || e.key === 'F10' && e.shiftKey || e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); under(id, e.key === 'ArrowUp'); } }
  });
  const onMenuKey = (e: KeyboardEvent) => {
    const all = choices(), i = all.indexOf(document.activeElement as HTMLButtonElement), keys: Record<string, number> = { ArrowDown: (i + 1) % all.length, ArrowUp: (i + all.length - 1) % all.length, Home: 0, End: all.length - 1 }, to = keys[e.key];
    if (to !== undefined) { e.preventDefault(); all[to]?.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === 'Tab') close();
  };

  return (
    <div {...rest} ref={root} className={`kui-contextmenu ${className}`.trim()}>
      <ul aria-label={label} tabIndex={-1} onFocus={e => { held.current = (e.target as HTMLElement).dataset.id; }} onBlur={e => { if (e.relatedTarget && !box.current?.contains(e.relatedTarget)) held.current = undefined; }}>
        {items.map(x => <li key={x.id} className={x.id === item?.id ? 'on' : undefined} {...row(x.id)}>
          <span><b>{x.name}</b>{x.note && <small>{x.note}</small>}</span>
          <button type="button" className="mo" data-id={x.id} aria-haspopup="menu" aria-expanded={x.id === item?.id} aria-label={t.menu(x.name)} onClick={() => x.id === item?.id ? close() : under(x.id)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v.01M8 8v.01M8 13v.01" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg></button>
        </li>)}
      </ul>
      {item && <div className="mn" role="menu" ref={box} aria-label={t.menu(item.name)} onKeyDown={onMenuKey} onContextMenu={e => e.preventDefault()}>
        {actions.map(a => <button key={a.label} type="button" role="menuitem" tabIndex={-1} className={a.danger ? 'del' : undefined} onClick={() => { close(); a.onSelect(item); }}>{a.label}</button>)}
      </div>}
    </div>
  );
}
