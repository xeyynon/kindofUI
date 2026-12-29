// Dropdown menu, from kindofui: https://kindofui.suryapratik.dev/patterns/dropdown
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './dropdown.css';

export type DropdownItem = { label: ReactNode; onSelect: () => void; /** Red text, for "Sign out" or "Delete". */ danger?: boolean } | 'line';

export type DropdownProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** What the button shows. */
  label: ReactNode;
  items: readonly DropdownItem[];
  /** Shows above the items, for example a name and an email address. */
  header?: ReactNode;
  /** The side of the button that the menu lines up with. */
  align?: 'start' | 'end';
  /** Leave it out, and the component opens and closes itself. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Dropdown({ label, items, header, align = 'start', open, onOpenChange, className = '', ...rest }: DropdownProps) {
  const buttonId = useId();
  const [own, setOwn] = useState(false);
  const now = open ?? own;
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const start = useRef<'first' | 'last'>('first');

  const set = (next: boolean) => {
    if (next === now) return;
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };
  const entries = () => [...(box.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])];

  // The focus goes into the menu when it opens.
  useEffect(() => {
    if (now) entries().at(start.current === 'first' ? 0 : -1)?.focus();
  }, [now]);

  // A press next to the menu closes it.
  const close = useRef(() => {});
  useEffect(() => { close.current = () => set(false); });
  useEffect(() => {
    if (!now) return;
    const away = (e: PointerEvent) => { if (e.target instanceof Node && !box.current?.contains(e.target)) close.current(); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [now]);

  const onButtonKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    start.current = e.key === 'ArrowDown' ? 'first' : 'last';
    set(true);
  };

  const onMenuKey = (e: KeyboardEvent) => {
    const all = entries(), n = all.length, i = all.findIndex(x => x === document.activeElement);
    const steps: Record<string, number> = { ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 };
    const next = all[steps[e.key] ?? -1];
    if (next) { e.preventDefault(); next.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); set(false); button.current?.focus(); }
    else if (e.key === 'Tab') set(false);
  };

  return (
    <div {...rest} ref={box} className={`kui-dropdown ${className}`.trim()}>
      <button ref={button} type="button" className="ab" id={buttonId} aria-haspopup="menu" aria-expanded={now}
        onClick={() => { start.current = 'first'; set(!now); }} onKeyDown={onButtonKey}>{label}</button>
      {now && (
        <div className={align === 'end' ? 'menu end' : 'menu'} role="menu" aria-labelledby={buttonId} onKeyDown={onMenuKey}>
          {header && <div className="who">{header}</div>}
          {items.map((item, i) => item === 'line'
            ? <hr key={i} />
            : <button key={i} type="button" role="menuitem" tabIndex={-1} className={item.danger ? 'out' : undefined}
                onClick={() => { set(false); button.current?.focus(); item.onSelect(); }}>{item.label}</button>)}
        </div>
      )}
    </div>
  );
}
