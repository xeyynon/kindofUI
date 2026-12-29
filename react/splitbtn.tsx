// Split button, from kindofui: https://kindofui.suryapratik.dev/patterns/splitbtn
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './splitbtn.css';

export type SplitButtonProps = Omit<ComponentProps<'div'>, 'children' | 'onClick'> & {
  /** What the main part shows. */
  label: ReactNode;
  /** The main part acts at once. */
  onClick: () => void;
  /** The name of the arrow button and of the menu, for a screen reader. */
  menuLabel: string;
  items: readonly { label: ReactNode; onSelect: () => void }[];
  disabled?: boolean;
};

export function SplitButton({ label, onClick, menuLabel, items, disabled, className = '', ...rest }: SplitButtonProps) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLButtonElement>(null);
  const entries = () => [...(box.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])];

  // The menu takes the focus. A press next to it closes it.
  useEffect(() => {
    if (!open) return;
    entries()[0]?.focus();
    const away = (e: PointerEvent) => { if (e.target instanceof Node && !box.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const closeAndReturn = () => { setOpen(false); arrow.current?.focus(); };

  const onMenuKey = (e: KeyboardEvent) => {
    const all = entries(), n = all.length, i = all.findIndex(x => x === document.activeElement);
    const steps: Record<string, number> = { ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 };
    const next = all[steps[e.key] ?? -1];
    if (next) { e.preventDefault(); next.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeAndReturn(); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div {...rest} ref={box} className={`kui-splitbtn ${className}`.trim()}>
      <button type="button" className="go" disabled={disabled} onClick={() => { setOpen(false); onClick(); }}>{label}</button>
      <button ref={arrow} type="button" className="more" disabled={disabled} aria-haspopup="menu" aria-expanded={open} aria-label={menuLabel}
        onClick={() => setOpen(!open)} onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } }}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div className="mn" role="menu" aria-label={menuLabel} onKeyDown={onMenuKey}>
          {items.map((item, i) => <button key={i} type="button" role="menuitem" tabIndex={-1} onClick={() => { closeAndReturn(); item.onSelect(); }}>{item.label}</button>)}
        </div>
      )}
    </div>
  );
}
