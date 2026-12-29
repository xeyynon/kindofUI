// Bottom tab bar, from kindofui: https://kindofui.suryapratik.dev/patterns/tabbar
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './tabbar.css';

export type TabBarProps<V extends string> = Omit<ComponentProps<'nav'>, 'children' | 'defaultValue'> & {
  /** The name of the bar, for a screen reader. */
  label: string;
  /** Three to five sections. */
  items: readonly { value: V; label: ReactNode; icon: ReactNode }[];
  /** The open section. Leave it out, and the component keeps it itself. */
  value?: V;
  defaultValue?: V;
  onValueChange?: (value: V) => void;
};

/** The main sections of a phone app. Put it at the bottom of the screen with "position: fixed". */
export function TabBar<V extends string>({ label, items, value, defaultValue, onValueChange, className = '', ...rest }: TabBarProps<V>) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.value);
  const now = value ?? own;

  const pick = (next: V) => {
    if (next === now) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <nav aria-label={label} {...rest} className={`kui-tabbar tb ${className}`.trim()}>
      {items.map(i => (
        <button key={i.value} type="button" className={i.value === now ? 'on' : undefined} aria-current={i.value === now ? 'page' : undefined} onClick={() => pick(i.value)}>
          <span aria-hidden="true">{i.icon}</span>{i.label}
        </button>
      ))}
    </nav>
  );
}
