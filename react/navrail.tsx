// Navigation rail, from kindofui: https://kindofui.suryapratik.dev/patterns/navrail
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './navrail.css';

export type NavRailProps<V extends string> = Omit<ComponentProps<'nav'>, 'children' | 'defaultValue'> & {
  /** The name of the bar, for a screen reader. */
  label: string;
  items: readonly { value: V; label: ReactNode; icon: ReactNode }[];
  /** The open section. Leave it out, and the component keeps it itself. */
  value?: V;
  defaultValue?: V;
  onValueChange?: (value: V) => void;
  /** The main action of the app, above the sections. */
  action?: { label: string; icon: ReactNode; onClick: () => void };
};

/** A slim bar on the left with a picture and a word for each section. */
export function NavRail<V extends string>({ label, items, value, defaultValue, onValueChange, action, className = '', ...rest }: NavRailProps<V>) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.value);
  const now = value ?? own;

  const pick = (next: V) => {
    if (next === now) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <nav aria-label={label} {...rest} className={`kui-navrail rl ${className}`.trim()}>
      {action && <button type="button" className="fb" aria-label={action.label} onClick={action.onClick}>{action.icon}</button>}
      {items.map(i => (
        <button key={i.value} type="button" className={i.value === now ? 'item on' : 'item'} aria-current={i.value === now ? 'page' : undefined} onClick={() => pick(i.value)}>
          <i aria-hidden="true">{i.icon}</i>{i.label}
        </button>
      ))}
    </nav>
  );
}
