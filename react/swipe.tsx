// Gesture-based UI, from kindofui: https://kindofui.suryapratik.dev/patterns/swipe
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, PointerEvent, ReactNode } from 'react';
import './swipe.css';

export type SwipeCard = {
  id: string | number;
  /** The name of the card, for a screen reader. */
  name: string;
  content: ReactNode;
  /** A CSS background. The text on it is white. */
  background?: string;
};
export type SwipeWay = 'left' | 'right';

export type SwipeDeckProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The first card is on top. Take a card out of the list when onSwipe runs. */
  cards: readonly SwipeCard[];
  onSwipe: (id: SwipeCard['id'], way: SwipeWay) => void;
  /** The two buttons do the same job as a swipe. The label is for a screen reader. */
  left: { label: string; icon: ReactNode };
  right: { label: string; icon: ReactNode };
  /** Shows when no card is left. */
  empty?: ReactNode;
};

/** Drag the top card to the left or to the right, or press a button. */
export function SwipeDeck({ cards, onSwipe, left, right, empty, className = '', ...rest }: SwipeDeckProps) {
  const [drag, setDrag] = useState<number>(); // how far the top card is from its place, in pixels
  const [gone, setGone] = useState<{ id: SwipeCard['id']; way: SwipeWay }>();
  const start = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const top = cards[0];

  const swipe = (way: SwipeWay) => {
    if (!top || gone) return;
    setDrag(undefined);
    setGone({ id: top.id, way });
    timer.current = setTimeout(() => { setGone(undefined); onSwipe(top.id, way); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300);
  };
  const end = () => {
    if (drag === undefined) return;
    setDrag(undefined);
    if (Math.abs(drag) > 70) swipe(drag < 0 ? 'left' : 'right');
  };
  const hold = (e: PointerEvent<HTMLElement>) => { if (gone || e.button) return; start.current = e.clientX; setDrag(0); e.currentTarget.setPointerCapture(e.pointerId); };

  const look = (c: SwipeCard) => {
    if (gone?.id === c.id) return { transform: `translateX(${gone.way === 'left' ? -260 : 260}px) rotate(${gone.way === 'left' ? -25 : 25}deg)`, opacity: 0 };
    return c === top && drag !== undefined ? { transform: `translateX(${drag}px) rotate(${drag / 12}deg)` } : {};
  };

  return (
    <div {...rest} className={`kui-swipe ${className}`.trim()}>
      <div className="deck">
        {!top && empty}
        {cards.slice(0, 3).reverse().map(c => (
          <div key={c.id} className={c === top && drag !== undefined ? 'sc drag' : 'sc'} style={{ background: c.background, ...look(c) }} aria-hidden={c !== top || undefined}
            onPointerDown={c === top ? hold : undefined} onPointerMove={e => { if (c === top && drag !== undefined) setDrag(e.clientX - start.current); }} onPointerUp={end} onPointerCancel={() => setDrag(undefined)}>
            {c.content}
          </div>
        ))}
      </div>
      <span className="sr" role="status">{top?.name}</span>
      <div className="acts">
        <button type="button" aria-label={left.label} aria-disabled={!top || undefined} onClick={e => { if (e.detail < 2) swipe('left'); }}>{left.icon}</button>
        <button type="button" aria-label={right.label} aria-disabled={!top || undefined} onClick={e => { if (e.detail < 2) swipe('right'); }}>{right.icon}</button>
      </div>
    </div>
  );
}
