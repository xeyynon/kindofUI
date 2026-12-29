// Pull to refresh, from kindofui: https://kindofui.suryapratik.dev/patterns/pulltorefresh
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './pulltorefresh.css';

export type PullToRefreshProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Loads the new items. Return what a screen reader says after it, for example "1 new message". */
  onRefresh: () => Promise<string | void>;
  /** The button in the title row. It does the same job as a pull. */
  buttonLabel: ReactNode;
  /** What a screen reader says while it loads. */
  loadingText: string;
  /** What a screen reader says when it did not work. */
  failedText?: string;
  children: ReactNode;
};

/** A list with its own scroll. Give it a height. A pull down from its top loads new items. */
export function PullToRefresh({ title, onRefresh, buttonLabel, loadingText, failedText = 'Not refreshed. Try again.', children, className = '', ...rest }: PullToRefreshProps) {
  const [pull, setPull] = useState<number>(); // pixels, while a finger or the mouse holds the list
  const [loading, setLoading] = useState(false);
  const [said, setSaid] = useState('');
  const list = useRef<HTMLDivElement>(null);
  const running = useRef(false);

  const load = async () => {
    if (running.current) return;
    running.current = true;
    setLoading(true);
    setSaid(loadingText);
    try { setSaid(await onRefresh() ?? ''); } catch { setSaid(failedText); }
    running.current = false;
    setLoading(false);
  };
  const latest = useRef(load);
  useEffect(() => { latest.current = load; });

  // A browser lets a page stop a scroll only from a listener that is not passive, and React adds passive ones.
  useEffect(() => {
    const box = list.current;
    if (!box) return;
    const off = new AbortController(), on = { signal: off.signal };
    let from: number | undefined, far = 0;
    const begin = (y: number) => { if (!running.current && box.scrollTop <= 0) { from = y; far = 0; } };
    const move = (y: number) => { if (from === undefined) return false; far = Math.max(0, Math.min(90, (y - from) * 0.6)); setPull(far); return far > 0; };
    const end = () => { if (from === undefined) return; from = undefined; setPull(undefined); if (far > 55) void latest.current(); far = 0; };

    box.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.button || (e.target instanceof Element && e.target.closest('button, a, input, select, textarea'))) return; begin(e.clientY); if (from !== undefined) box.setPointerCapture(e.pointerId); }, on);
    box.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') move(e.clientY); }, on);
    box.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') end(); }, on);
    box.addEventListener('pointercancel', e => { if (e.pointerType !== 'touch') end(); }, on);
    box.addEventListener('touchstart', e => { const f = e.touches[0]; if (f) begin(f.clientY); }, { ...on, passive: true });
    box.addEventListener('touchmove', e => { const f = e.touches[0]; if (!f || from === undefined) return; if (f.clientY > from && e.cancelable) { e.preventDefault(); move(f.clientY); } else { far = 0; end(); } }, { ...on, passive: false });
    box.addEventListener('touchend', end, on);
    box.addEventListener('touchcancel', end, on);
    return () => off.abort();
  }, []);

  const y = pull ?? (loading ? 48 : 0);
  const still = pull === undefined ? undefined : 'none';

  return (
    <div {...rest} className={`kui-pulltorefresh ${className}`.trim()}>
      <div className={loading ? 'ind go' : 'ind'} aria-hidden="true" style={{ transition: still, transform: y ? `translateY(${y - 40}px) rotate(${pull ? pull * 4 : 0}deg)` : undefined }}><span className="spin" /></div>
      <div ref={list} className="lst" aria-busy={loading} style={{ transition: still, transform: y ? `translateY(${y}px)` : undefined }}>
        <div className="hd2">{title}<button type="button" aria-disabled={loading || undefined} onClick={() => void load()}>{buttonLabel}</button></div>
        {children}
      </div>
      <span className="sr" role="status">{said}</span>
    </div>
  );
}
