// Full-screen sections (scroll snap), from kindofui: https://kindofui.suryapratik.dev/patterns/fullscreen
// SPDX-License-Identifier: MIT-0
'use client';
import { Children, useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import './fullscreen.css';

export type SnapSectionsProps = ComponentProps<'div'> & {
  label?: string;
  /** The name of each dot. The number starts at 1. Give the title of the section when it has one. */
  dotLabel?: (number: number) => string;
};

/** Sections that fill the box and stop one by one. The box is 290 pixels high: use style={{ height: '100dvh' }} for a full page. */
export function SnapSections({ label = 'Sections', dotLabel = n => `Section ${n}`, className = '', children, ...rest }: SnapSectionsProps) {
  const [now, setNow] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const look = () => { const el = box.current; if (el?.clientHeight) setNow(Math.round(el.scrollTop / el.clientHeight)); };
  // The browser can bring the box back at the place where it was.
  useEffect(look, []);

  const go = (i: number) => {
    const el = box.current, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollTo({ top: i * el.clientHeight, behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <div {...rest} className={`kui-fullscreen ${className}`.trim()}>
      <div ref={box} className="scr" tabIndex={0} role="region" aria-label={label} onScroll={look}>{children}</div>
      <div className="dots">
        {Children.toArray(children).map((_, i) => <button key={i} type="button" className={i === now ? 'on' : undefined} aria-label={dotLabel(i + 1)} aria-current={i === now || undefined} onClick={() => go(i)} />)}
      </div>
    </div>
  );
}

export type SnapSectionProps = ComponentProps<'div'> & { background?: string };

export function SnapSection({ background, style, ...rest }: SnapSectionProps) {
  return <div {...rest} style={{ background, ...style }} />;
}
