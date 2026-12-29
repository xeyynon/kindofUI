// Hover card, from kindofui: https://kindofui.suryapratik.dev/patterns/hovercard
// SPDX-License-Identifier: MIT-0
'use client';
import { cloneElement, useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import './hovercard.css';

export type HoverCardProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** Short facts. Use <i> for initials, <b> for the name and <small> for each line. Put no links or buttons here, because the keyboard cannot reach them. */
  card: ReactNode;
  /** One link. It must also work without the card. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
};

/** A small card about a link. It opens when the pointer stays on the link, or with the focus. The pointer can move onto the card. Escape closes it. */
export function HoverCard({ card, children, className = '', ...rest }: HoverCardProps) {
  const id = useId(), root = useRef<HTMLSpanElement>(null), box = useRef<HTMLSpanElement>(null), timer = useRef(0), [open, setOpen] = useState(false);
  const later = (next: boolean, wait: number) => { clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(next), wait); };
  const now = (next: boolean) => { clearTimeout(timer.current); setOpen(next); };

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const c = box.current, link = root.current?.firstElementChild?.getBoundingClientRect();
    if (!open || !c || !link) return;
    // The card stands under the link. It stays inside the window, and goes above the link when there is no room below.
    c.style.margin = '0';
    const at = c.getBoundingClientRect(), up = at.bottom > window.innerHeight && link.top >= at.height;
    c.style.marginLeft = `${Math.max(8, Math.min(link.left, document.documentElement.clientWidth - at.width - 8)) - at.left}px`;
    c.style.marginTop = `${(up ? link.top - at.height : link.bottom) - at.top}px`;
    // The focus can be anywhere when the pointer opens the card, so the whole page listens.
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); now(false); } };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [open]);

  return (
    <span {...rest} ref={root} className={`kui-hovercard ${className}`.trim()} onFocus={() => now(true)} onBlur={() => now(false)}
      onMouseEnter={() => { if (open) clearTimeout(timer.current); else later(true, 350); }} onMouseLeave={() => { if (root.current?.contains(document.activeElement)) clearTimeout(timer.current); else later(false, 300); }}>
      {cloneElement(children, { 'aria-describedby': id })}
      <span className="cd" role="tooltip" id={id} ref={box} hidden={!open}>{card}</span>
    </span>
  );
}
