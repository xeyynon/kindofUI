// Toolbar, from kindofui: https://kindofui.suryapratik.dev/patterns/toolbar
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './toolbar.css';

export type ToolbarButton = {
  /** The name of the tool. A screen reader says it, and it shows under the bar. */
  label: string;
  icon: ReactNode;
  onClick: () => void;
  /** For a tool that is on or off. */
  pressed?: boolean;
  /** The button stays reachable, but a press does nothing. */
  disabled?: boolean;
};

/** One of several, for example the shape of a picture. */
export type ToolbarChoice = {
  label: string;
  value: string;
  options: readonly { value: string; label: string; icon: ReactNode }[];
  onValueChange: (value: string) => void;
};

export type ToolbarProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: string;
  tools: readonly (ToolbarButton | ToolbarChoice)[];
  /** Shows under the bar until somebody points at a tool. Use false for no text under the bar. */
  hint?: string | false;
};

/** One Tab stop. The left and right arrow keys move, and the up and down arrow keys stay in a choice. */
export function Toolbar({ label, tools, hint = '', className = '', ...rest }: ToolbarProps) {
  const bar = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(0);
  const [name, setName] = useState('');

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const all = [...(bar.current?.querySelectorAll('button') ?? [])], n = all.length, i = all.findIndex(b => b === e.target);
    const d = getComputedStyle(e.currentTarget).direction === 'rtl' ? n - 1 : 1;   // the arrows follow the direction of the page
    const steps: Record<string, number> = { ArrowRight: (i + d) % n, ArrowLeft: (i + n - d) % n, Home: 0, End: n - 1 };
    let next: HTMLButtonElement | undefined = all[steps[e.key] ?? -1];
    const choice = [...(all[i]?.closest('[role=radiogroup]')?.querySelectorAll('button') ?? [])], at = choice.findIndex(b => b === e.target);
    if (at >= 0 && e.key === 'ArrowDown') next = choice[(at + 1) % choice.length];
    if (at >= 0 && e.key === 'ArrowUp') next = choice.at(at - 1);
    if (next) { e.preventDefault(); e.stopPropagation(); next.focus(); }
  };

  let count = 0;
  const shared = (text: string) => {
    const i = count++;
    return { type: 'button' as const, 'aria-label': text, tabIndex: i === stop ? 0 : -1, onFocus: () => { setStop(i); setName(text); }, onPointerEnter: () => setName(text) };
  };

  return (
    <div {...rest} className={`kui-toolbar ${className}`.trim()}>
      <div ref={bar} className="bar" role="toolbar" aria-label={label} onKeyDown={onKeyDown}>
        {tools.map(t => 'options' in t
          ? (
            <span key={t.label} className="g" role="radiogroup" aria-label={t.label}>
              {t.options.map(o => <button key={o.value} {...shared(o.label)} role="radio" aria-checked={o.value === t.value} onClick={() => t.onValueChange(o.value)}>{o.icon}</button>)}
            </span>
          )
          : <button key={t.label} {...shared(t.label)} aria-pressed={t.pressed} aria-disabled={t.disabled || undefined} onClick={() => { if (!t.disabled) t.onClick(); }}>{t.icon}</button>)}
      </div>
      {hint !== false && <p className="nm" role="status">{name || hint}</p>}
    </div>
  );
}
