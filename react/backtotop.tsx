// Back-to-top button, from kindofui: https://kindofui.suryapratik.dev/patterns/backtotop
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useState } from 'react';
import type { ComponentProps, RefObject } from 'react';
import './backtotop.css';

export type BackToTopProps = Omit<ComponentProps<'button'>, 'children' | 'onClick'> & {
  /** The name of the button, for a screen reader. */
  label: string;
  /** The box that scrolls. Leave it out when the page itself scrolls. */
  box?: RefObject<HTMLElement | null>;
  /** The button shows after this many pixels. */
  after?: number;
};

/** Sits in the bottom right corner of the nearest box with "position: relative". Use "position: fixed" for the corner of the window. */
export function BackToTop({ label, box, after = 120, className = '', ...rest }: BackToTopProps) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const area = box?.current ?? null, target = area ?? window;
    const look = () => setShown((area ? area.scrollTop : window.scrollY) >= after);
    look();
    target.addEventListener('scroll', look, { passive: true });
    return () => target.removeEventListener('scroll', look);
  }, [box, after]);

  const go = () => {
    const area = box?.current ?? null;
    (area ?? window).scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    // The button goes away, so the focus moves to the top with the person.
    const start = area ?? document.body;
    if (!start.hasAttribute('tabindex')) start.tabIndex = -1;
    start.focus({ preventScroll: true });
  };

  if (!shown) return null;
  return <button type="button" aria-label={label} {...rest} className={`kui-backtotop up ${className}`.trim()} onClick={go}>↑</button>;
}
