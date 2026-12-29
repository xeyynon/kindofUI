// Model picker, from kindofui: https://kindofui.suryapratik.dev/patterns/modelpicker
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './modelpicker.css';

export type Model<V extends string = string> = {
  value: V;
  label: string;
  /** What it is good at, in plain words. */
  note?: ReactNode;
};

export type ModelPickerProps<V extends string> = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  /** The name of the menu, for a screen reader. */
  label: string;
  models: readonly Model<V>[];
  /** The chosen model. Leave it out, and the component keeps it itself. */
  value?: V;
  defaultValue?: V;
  onValueChange?: (value: V) => void;
  /** The side on which the menu opens. */
  side?: 'top' | 'bottom';
};

export function ModelPicker<V extends string>({ label, models, value, defaultValue, onValueChange, side = 'top', className = '', ...rest }: ModelPickerProps<V>) {
  const menuId = useId();
  const [own, setOwn] = useState(defaultValue ?? models[0]?.value);
  const [open, setOpen] = useState(false);
  const now = value ?? own;
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = () => [...(box.current?.querySelectorAll<HTMLElement>('[role=menuitemradio]') ?? [])];

  // The focus goes to the chosen model when the menu opens.
  useEffect(() => {
    if (!open) return;
    (box.current?.querySelector<HTMLElement>('[role=menuitemradio][aria-checked=true]') ?? items()[0])?.focus({ preventScroll: true });
    const away = (e: PointerEvent) => { if (e.target instanceof Node && !box.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const close = () => { setOpen(false); button.current?.focus({ preventScroll: true }); };

  const pick = (next: V) => {
    close();
    if (next === now) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  const onMenuKey = (e: KeyboardEvent) => {
    const all = items(), n = all.length, i = all.findIndex(x => x === document.activeElement);
    const steps: Record<string, number> = { ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 };
    const next = all[steps[e.key] ?? -1];
    if (next) { e.preventDefault(); next.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
  };

  const name = models.find(m => m.value === now)?.label ?? '';

  return (
    <div {...rest} ref={box} className={`kui-modelpicker pk ${className}`.trim()}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={button} type="button" className="b cur" aria-haspopup="menu" aria-expanded={open} aria-controls={open ? menuId : undefined} aria-label={`${label}: ${name}`}
        onClick={() => setOpen(!open)} onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); } }}>
        <span>{name}</span>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      {open && (
        <div className={side === 'top' ? 'mn' : 'mn under'} role="menu" id={menuId} aria-label={label} onKeyDown={onMenuKey}>
          {models.map(m => (
            <button key={m.value} type="button" role="menuitemradio" aria-checked={m.value === now} tabIndex={-1} onClick={() => pick(m.value)}>
              <b>{m.label}</b>{m.note && <span>{m.note}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export type ModelAnswerProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The answer. Leave it out while there is none. */
  children?: ReactNode;
  /** Who wrote the answer, or why there is none. A screen reader reads it. */
  by: ReactNode;
  failed?: boolean;
  /** Buttons for what happens next, for example "Send with Fast". */
  actions?: ReactNode;
};

/** An answer that names the model that wrote it. */
export function ModelAnswer({ children, by, failed = false, actions, className = '', ...rest }: ModelAnswerProps) {
  return (
    <div {...rest} className={`kui-modelpicker ${className}`.trim()}>
      {children && <p className="tx">{children}</p>}
      <p className={failed ? 'by err' : 'by'} role="status">{by}</p>
      {actions && <div className="row er">{actions}</div>}
    </div>
  );
}
