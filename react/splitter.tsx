// Window splitter, from kindofui: https://kindofui.suryapratik.dev/patterns/splitter
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './splitter.css';

const TEXTS = { presets: 'Width of the first part', closed: 'Closed', percent: (n: number) => `${n} percent` };

export type SplitterProps = Omit<ComponentProps<'div'>, 'children'> & {
  first: ReactNode;
  second: ReactNode;
  /** The names of the two parts for a screen reader, for example ["Chapters", "Chapter 2"]. The bar has the name of the first part. */
  labels: readonly [first: string, second: string];
  /** The width of the first part, in percent. 0 closes it. */
  defaultSize?: number;
  /** The smallest and the largest width, in percent. Below half of the smallest width, the part closes. */
  min?: number;
  max?: number;
  onSizeChange?: (size: number) => void;
  /** Buttons that set a width. They also work without a drag. */
  presets?: readonly { label: string; size: number }[];
  /** The height of the two parts, for example 400 or "60vh". */
  height?: number | string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Two parts with a bar between them. Drag the bar, or use the arrow keys, Home and End. Enter closes the first part and opens it again. */
export function Splitter({ first, second, labels, defaultSize = 40, min = 10, max = 70, onSizeChange, presets = [], height = 238, texts, className = '', ...rest }: SplitterProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), box = useRef<HTMLDivElement>(null);
  const fit = (n: number) => n < min / 2 ? 0 : Math.max(min, Math.min(max, Math.round(n)));
  const [size, setSize] = useState(fit(defaultSize)), last = useRef(size || min);

  const set = (n: number) => {
    const next = fit(n);
    if (next) last.current = next;
    if (next === size) return;
    setSize(next);
    onSizeChange?.(next);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const less = size <= min ? 0 : size - 5, more = size ? size + 5 : min, rtl = getComputedStyle(e.currentTarget).direction === 'rtl';   // the arrows follow the direction of the page
    const keys: Record<string, number> = { ArrowLeft: rtl ? more : less, ArrowRight: rtl ? less : more, Home: 0, End: max, Enter: size ? 0 : last.current }, n = keys[e.key];
    if (n === undefined) return;
    e.preventDefault();
    set(n);
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus();
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const area = box.current?.getBoundingClientRect();
    if (area?.width && e.currentTarget.hasPointerCapture(e.pointerId)) set(((getComputedStyle(e.currentTarget).direction === 'rtl' ? area.right - e.clientX : e.clientX - area.left) - 5) / area.width * 100);
  };

  return (
    <div {...rest} className={`kui-splitter ${className}`.trim()}>
      {presets.length > 0 && <div className="tb" role="group" aria-label={t.presets}>{presets.map(p => <button key={p.label} type="button" aria-pressed={p.size === size} onClick={() => set(p.size)}>{p.label}</button>)}</div>}
      <div className="ps" ref={box} style={{ height, '--w': `${size}%` } as CSSProperties}>
        <div className="a" id={id} tabIndex={0} role="region" aria-label={labels[0]} hidden={!size}>{first}</div>
        <div className="bar" role="separator" aria-orientation="vertical" tabIndex={0} aria-label={labels[0]} aria-controls={id} aria-valuemin={0} aria-valuemax={max} aria-valuenow={size} aria-valuetext={size ? t.percent(size) : t.closed} onKeyDown={onKeyDown} onPointerDown={onPointerDown} onPointerMove={onPointerMove} />
        <div className="z" tabIndex={0} role="region" aria-label={labels[1]}>{second}</div>
      </div>
    </div>
  );
}
