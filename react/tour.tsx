// Product tour, from kindofui: https://kindofui.vercel.app/patterns/tour
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import './tour.css';

export type TourStep = {
  /** The part of the page that this step explains. */
  target: RefObject<HTMLElement | null>;
  title: ReactNode;
  text: ReactNode;
};

export type TourProps = {
  steps: readonly TourStep[];
  open: boolean;
  /** Runs on Done, on Skip and on Escape. The focus goes back to the button that started the tour. */
  onClose: () => void;
  label?: string;
};

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** A hole in a dark layer shows the part, and the tip sits next to it. */
export function Tour({ open, ...rest }: TourProps) {
  return open ? <Running {...rest} /> : null;
}

function Running({ steps, onClose, label = 'Product tour' }: Omit<TourProps, 'open'>) {
  const [i, setI] = useState(0);
  const hole = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const step = steps[i];
  const target = step?.target;

  // The focus goes to the tip, and back when the tour ends.
  useEffect(() => {
    const before = document.activeElement;
    next.current?.focus({ preventScroll: true });
    return () => { if (before instanceof HTMLElement) before.focus({ preventScroll: true }); };
  }, []);

  // Put the hole over the part and the tip under it, or above it when there is no room.
  useBrowserLayoutEffect(() => {
    const part = target?.current;
    if (!part) return;
    part.scrollIntoView({ block: 'nearest' });
    const place = () => {
      if (!hole.current || !tip.current) return;
      const r = part.getBoundingClientRect(), t = tip.current, below = r.bottom + 14, above = r.top - 14 - t.offsetHeight;
      Object.assign(hole.current.style, { left: `${r.left - 4}px`, top: `${r.top - 4}px`, width: `${r.width + 8}px`, height: `${r.height + 8}px` });
      t.style.left = `${Math.max(10, Math.min(document.documentElement.clientWidth - t.offsetWidth - 10, r.left))}px`;
      t.style.top = `${below + t.offsetHeight > innerHeight && above > 0 ? above : below}px`;
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(document.documentElement); watch.observe(part);
    window.addEventListener('scroll', place, { capture: true, passive: true });
    window.addEventListener('resize', place);
    return () => { watch.disconnect(); window.removeEventListener('scroll', place, { capture: true }); window.removeEventListener('resize', place); };
  }, [target]);

  if (!step) return null;
  const last = i === steps.length - 1;
  const back = () => { setI(i - 1); if (i === 1) next.current?.focus(); }; // the Back button goes away on the first step

  return (
    <div className="kui-tour" onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); } }}>
      <div ref={hole} className="hole" aria-hidden="true" />
      <div ref={tip} className="tip" role="group" aria-label={label}>
        <div aria-live="polite"><small>{i + 1} of {steps.length}</small><b>{step.title}</b><p>{step.text}</p></div>
        <div className="ft">
          <button type="button" className="skp" onClick={onClose}>Skip</button>
          {i > 0 && <button type="button" onClick={back}>Back</button>}
          <button ref={next} type="button" className="nx" onClick={() => { if (last) onClose(); else setI(i + 1); }}>{last ? 'Done' : 'Next'}</button>
        </div>
      </div>
    </div>
  );
}
