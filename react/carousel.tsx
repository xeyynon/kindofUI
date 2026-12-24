// Carousel / slider, from kindofui: https://kindofui.vercel.app/patterns/carousel
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './carousel.css';

const GAP = 10; // the space between two slides in the CSS

export type CarouselProps = Omit<ComponentProps<'section'>, 'children'> & {
  label: string;
  slides: readonly { id: string | number; content: ReactNode; style?: CSSProperties }[];
  /** Runs when another slide is in view. The first slide is 0. */
  onSlideChange?: (index: number) => void;
};

/** Scroll snap does the moving, so a finger, a wheel and the arrow keys work too. It never moves by itself. */
export function Carousel({ label, slides, onSlideChange, className = '', ...rest }: CarouselProps) {
  const row = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);

  const go = (i: number) => {
    const el = row.current;
    if (!el) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, i)) * (el.clientWidth + GAP), behavior: calm ? 'auto' : 'smooth' });
  };
  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / (el.clientWidth + GAP));
    if (i !== now) { setNow(i); onSlideChange?.(i); }
  };

  return (
    <section {...rest} aria-roledescription="carousel" aria-label={label} className={`kui-carousel ${className}`.trim()}>
      <div ref={row} className="tr" tabIndex={0} role="group" aria-label="Slides" onScroll={onScroll}>
        {slides.map((s, i) => <div key={s.id} className="sl" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} style={s.style}>{s.content}</div>)}
      </div>
      <button type="button" className="ar l" aria-label="Previous slide" onClick={() => go(now - 1)}>‹</button>
      <button type="button" className="ar r" aria-label="Next slide" onClick={() => go(now + 1)}>›</button>
      <div className="dots">
        {slides.map((s, i) => <button key={s.id} type="button" className={i === now ? 'on' : undefined} aria-label={`Slide ${i + 1}`} aria-current={i === now ? true : undefined} onClick={() => go(i)} />)}
      </div>
    </section>
  );
}
