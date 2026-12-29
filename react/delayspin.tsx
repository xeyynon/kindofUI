// Delayed spinner (no flash of loading), from kindofui: https://kindofui.suryapratik.dev/patterns/delayspin
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import './delayspin.css';

/** Says when to show a loader: only after the delay, and then for a minimum time. Use it with your own loader too. */
export function useDelayedLoading(loading: boolean, delay = 300, minTime = 500) {
  const [show, setShow] = useState(false);
  const since = useRef(0);

  useEffect(() => {
    if (loading === show) return;
    const wait = loading ? delay : Math.max(0, minTime - (performance.now() - since.current));
    const timer = setTimeout(() => { since.current = performance.now(); setShow(loading); }, wait);
    return () => clearTimeout(timer);
  }, [loading, show, delay, minTime]);

  return show;
}

export type DelayedSpinnerProps = ComponentProps<'div'> & {
  loading: boolean;
  /** Milliseconds before the spinner shows. A shorter wait shows no spinner at all. */
  delay?: number;
  /** Milliseconds that the spinner stays after it shows, so it never flashes. */
  minTime?: number;
  /** What a screen reader says when the spinner shows. */
  label?: string;
};

/** Covers its content with a spinner when loading takes long. */
export function DelayedSpinner({ loading, delay, minTime, label = 'Loading', children, className = '', ...rest }: DelayedSpinnerProps) {
  const show = useDelayedLoading(loading, delay, minTime);

  return (
    <div {...rest} className={`kui-delayspin ${className}`.trim()} aria-busy={show}>
      {children}
      {show && <div className="ov"><span className="ring" aria-hidden="true" /></div>}
      <span className="sr" role="status">{show ? label : ''}</span>
    </div>
  );
}
