// Scrollytelling, from kindofui: https://kindofui.suryapratik.dev/patterns/scrolly
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './scrolly.css';

export type StoryStep = {
  text: ReactNode;
  /** What stands still on the left while this step is in the middle. Use the same element in each step, and CSS can move it from one state to the next. */
  visual: ReactNode;
};

export type ScrollStoryProps = Omit<ComponentProps<'div'>, 'children'> & {
  steps: readonly StoryStep[];
  label?: string;
  /** A short line under the picture. */
  hint?: ReactNode;
};

/** The text scrolls, and the picture next to it changes with the step in the middle. The box is 290 pixels high: change that with style. */
export function ScrollStory({ steps, label = 'Story steps', hint, className = '', ...rest }: ScrollStoryProps) {
  const [now, setNow] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  // The step that is nearest to the middle of the box.
  const look = () => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect(), middle = r.top + el.clientHeight / 2;
    const far = [...el.children].map(c => { const s = c.getBoundingClientRect(); return Math.abs(s.top + s.height / 2 - middle); });
    setNow(Math.max(0, far.indexOf(Math.min(...far))));
  };
  // The browser can bring the box back at the place where it was.
  useEffect(look, []);

  return (
    <div {...rest} className={`kui-scrolly ${className}`.trim()}>
      <div className="vis">{steps[now]?.visual}</div>
      <div ref={box} className="steps" tabIndex={0} role="region" aria-label={label} onScroll={look}>
        {steps.map((s, i) => <div key={i} className={i === now ? 'step on' : 'step'}>{s.text}</div>)}
      </div>
      {hint && <span className="hint">{hint}</span>}
    </div>
  );
}
