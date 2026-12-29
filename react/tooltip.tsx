// Tooltips & popovers, from kindofui: https://kindofui.suryapratik.dev/patterns/tooltip
// SPDX-License-Identifier: MIT-0
'use client';
import { cloneElement, useEffect, useId, useRef, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import './tooltip.css';

export type TooltipProps = {
  text: ReactNode;
  /** A keyboard shortcut to show after the text. */
  keys?: string;
  /** One control that can get the focus, such as a button or a link. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
};

/** Shows a short text when the pointer or the focus is on the control. Escape hides it. */
export function Tooltip({ text, keys, children }: TooltipProps) {
  const id = useId();
  const [near, setNear] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Escape also works when only the pointer is there, so the page listens while the tooltip shows.
  useEffect(() => {
    if (!near || hidden) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();   // a dialog around it stays open
      setHidden(true);
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [near, hidden]);

  const come = () => setNear(true);
  const go = () => { setNear(false); setHidden(false); };

  return (
    <span className="kui-tooltip">
      <span className={hidden ? 'tw esc' : 'tw'} onMouseEnter={come} onMouseLeave={go} onFocus={come} onBlur={go}>
        {cloneElement(children, { 'aria-describedby': id })}
        <span role="tooltip" id={id} className="tt">{text}{keys && <> <kbd>{keys}</kbd></>}</span>
      </span>
    </span>
  );
}

export type PopoverProps = {
  /** What the button shows. */
  label: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** A button that shows a small panel with controls. Escape closes it, and the focus goes back to the button. */
export function Popover({ label, children, open, defaultOpen = false, onOpenChange }: PopoverProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultOpen);
  const button = useRef<HTMLButtonElement>(null);
  const now = open ?? own;

  const set = (next: boolean) => {
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };

  return (
    <span className="kui-tooltip">
      <span className="pw" onKeyDown={e => {
        if (e.key !== 'Escape' || !now) return;
        e.stopPropagation();
        set(false);
        button.current?.focus();
      }}>
        <button ref={button} type="button" className="sh" aria-expanded={now} aria-controls={id} onClick={() => set(!now)}>{label}</button>
        <div className="pop" id={id} hidden={!now}>{children}</div>
      </span>
    </span>
  );
}
