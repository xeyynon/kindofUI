// Floating action button (speed dial), from kindofui: https://kindofui.suryapratik.dev/patterns/fab
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './fab.css';

export type SpeedDialProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the button, for a screen reader. */
  label: string;
  actions: readonly { label: string; icon: ReactNode; onClick: () => void }[];
};

/** Sits in the bottom right corner of the nearest box with "position: relative". Use "position: fixed" for the corner of the window. */
export function SpeedDial({ label, actions, className = '', ...rest }: SpeedDialProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); button.current?.focus(); };

  return (
    <div {...rest} className={`kui-fab ${open ? 'open' : ''} ${className}`.trim()}
      onKeyDown={e => { if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); close(); } }}>
      {actions.map(a => (
        <div key={a.label} className="act">
          <span aria-hidden="true">{a.label}</span>
          <button type="button" aria-label={a.label} onClick={() => { close(); a.onClick(); }}>{a.icon}</button>
        </div>
      ))}
      <button ref={button} type="button" className="main" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}>+</button>
    </div>
  );
}
