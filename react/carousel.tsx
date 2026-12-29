// Carousel / slider, from kindofui: https://kindofui.suryapratik.dev/patterns/carousel
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './carousel.css';

const GAP = 10; // the space between two slides in the CSS

const TEXTS = {
  /** What a screen reader calls the whole part and each slide. */
  carousel: 'carousel', slide: 'slide',
  slides: 'Slides', previous: 'Previous slide', next: 'Next slide',
  place: (n: number, all: number) => `${n} of ${all}`,
  /** The name of each dot. */
  go: (n: number) => `Slide ${n}`
};

export type CarouselProps = Omit<ComponentProps<'section'>, 'children'> & {
  label: string;
  slides: readonly { id: string | number; content: ReactNode; style?: CSSProperties }[];
  /** Runs when another slide is in view. The first slide is 0. */
  onSlideChange?: (index: number) => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Scroll snap does the moving, so a finger, a wheel and the arrow keys work too. It never moves by itself. */
export function Carousel({ label, slides, onSlideChange, texts, className = '', ...rest }: CarouselProps) {
  const t = { ...TEXTS, ...texts };
  const row = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);

  const go = (i: number) => {
    const el = row.current;
    if (!el) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const side = getComputedStyle(el).direction === 'rtl' ? -1 : 1;   // in a right-to-left page scrollLeft counts down from 0
    el.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, i)) * (el.clientWidth + GAP) * side, behavior: calm ? 'auto' : 'smooth' });
  };
  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const i = Math.round(Math.abs(el.scrollLeft) / (el.clientWidth + GAP));
    if (i !== now) { setNow(i); onSlideChange?.(i); }
  };

  return (
    <section {...rest} aria-roledescription={t.carousel} aria-label={label} className={`kui-carousel ${className}`.trim()}>
      <div ref={row} className="tr" tabIndex={0} role="group" aria-label={t.slides} onScroll={onScroll}>
        {slides.map((s, i) => <div key={s.id} className="sl" role="group" aria-roledescription={t.slide} aria-label={t.place(i + 1, slides.length)} style={s.style}>{s.content}</div>)}
      </div>
      <button type="button" className="ar l" aria-label={t.previous} onClick={() => go(now - 1)}>‹</button>
      <button type="button" className="ar r" aria-label={t.next} onClick={() => go(now + 1)}>›</button>
      <div className="dots">
        {slides.map((s, i) => <button key={s.id} type="button" className={i === now ? 'on' : undefined} aria-label={t.go(i + 1)} aria-current={i === now ? true : undefined} onClick={() => go(i)} />)}
      </div>
    </section>
  );
}
