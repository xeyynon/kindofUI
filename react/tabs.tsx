// Tabs & segmented control, from kindofui: https://kindofui.suryapratik.dev/patterns/tabs
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './tabs.css';

export type Tab = { id: string; label: ReactNode; content: ReactNode };

export type TabsProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  /** The name of the list of tabs, for a screen reader. */
  label: string;
  tabs: readonly Tab[];
  /** The id of the open tab. Leave it out, and the component keeps it itself. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
};

/** Tab reaches the open tab. Left Arrow, Right Arrow, Home and End open another one. */
export function Tabs({ label, tabs, value, defaultValue, onValueChange, className = '', ...rest }: TabsProps) {
  const base = useId();
  const [own, setOwn] = useState(defaultValue ?? tabs[0]?.id);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const now = value ?? own;

  const pick = (id: string) => {
    if (id === now) return;
    if (value === undefined) setOwn(id);
    onValueChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const n = tabs.length, d = getComputedStyle(e.currentTarget).direction === 'rtl' ? n - 1 : 1;   // the arrows follow the direction of the page
    const steps: Record<string, number> = { ArrowRight: (i + d) % n, ArrowLeft: (i + n - d) % n, Home: 0, End: n - 1 };
    const next = tabs[steps[e.key] ?? -1];
    if (!next) return;
    e.preventDefault();
    pick(next.id);
    buttons.current.get(next.id)?.focus();
  };

  return (
    <div {...rest} className={`kui-tabs ${className}`.trim()}>
      <div className="ul" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button key={t.id} type="button" role="tab" id={`${base}-t-${t.id}`} className={t.id === now ? 'on' : undefined}
            aria-selected={t.id === now} aria-controls={`${base}-p-${t.id}`} tabIndex={t.id === now ? 0 : -1}
            ref={el => { if (el) buttons.current.set(t.id, el); else buttons.current.delete(t.id); }}
            onClick={() => pick(t.id)} onKeyDown={e => onKeyDown(e, i)}>{t.label}</button>
        ))}
      </div>
      {tabs.map(t => (
        <div key={t.id} role="tabpanel" className="panel" id={`${base}-p-${t.id}`} aria-labelledby={`${base}-t-${t.id}`} tabIndex={0} hidden={t.id !== now}>
          {t.content}
        </div>
      ))}
    </div>
  );
}

export type SegmentedControlProps<V extends string> = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  label: string;
  options: readonly { value: V; label: ReactNode }[];
  value?: V;
  defaultValue?: V;
  onValueChange?: (value: V) => void;
};

/** A few choices in one row. Each one is a button, so Tab reaches all of them. */
export function SegmentedControl<V extends string>({ label, options, value, defaultValue, onValueChange, className = '', ...rest }: SegmentedControlProps<V>) {
  const [own, setOwn] = useState(defaultValue ?? options[0]?.value);
  const now = value ?? own;

  const pick = (next: V) => {
    if (next === now) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <div {...rest} className={`kui-tabs ${className}`.trim()}>
      <div className="seg" role="group" aria-label={label}>
        {options.map(o => (
          <button key={o.value} type="button" className={o.value === now ? 'on' : undefined} aria-pressed={o.value === now} onClick={() => pick(o.value)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}
