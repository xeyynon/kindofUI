// Range slider, from kindofui: https://kindofui.suryapratik.dev/patterns/rangeslider
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './rangeslider.css';

export type Range = readonly [low: number, high: number];

export type RangeSliderProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'children'> & {
  label: string;
  min: number;
  max: number;
  step?: number;
  /** Leave it out, and the component keeps the range itself. */
  value?: Range;
  defaultValue?: Range;
  onValueChange?: (range: Range) => void;
  /** How a number is written, for example "₹2,000". */
  format?: (value: number) => string;
  /** The two numbers above the line. */
  rangeText?: (low: string, high: string) => string;
  /** The names of the two handles, for a screen reader. */
  handles?: readonly [low: string, high: string];
  /** How many things there are in each step. Shows as bars above the line. */
  counts?: readonly number[];
  /** Text under the line, for example "72 stays". */
  note?: ReactNode;
};

/** Two real range inputs on one line. A handle cannot pass the other one. */
export function RangeSlider({ label, min, max, step = 1, value, defaultValue, onValueChange, format = String, rangeText = (from, to) => `${from} to ${to}`, handles = ['Lowest', 'Highest'], counts, note, className = '', ...rest }: RangeSliderProps) {
  const [own, setOwn] = useState<Range>(defaultValue ?? [min, max]);
  const [low, high] = value ?? own;
  const lowField = useRef<HTMLInputElement>(null);
  const highField = useRef<HTMLInputElement>(null);
  const onLine = useRef(false);

  const set = (next: Range) => {
    if (next[0] === low && next[1] === high) return;
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  const setLow = (n: number) => set([Math.max(min, Math.min(n, high - step)), high]);
  const setHigh = (n: number) => set([low, Math.min(max, Math.max(n, low + step))]);

  // A press on the line moves the handle that is nearer, so nobody has to drag.
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!onLine.current) return;
    onLine.current = false;
    const box = e.currentTarget.getBoundingClientRect();
    const at = min + Math.round((e.clientX - box.left - 12) / (box.width - 24) * (max - min) / step) * step;
    const useLow = at < low || Math.abs(at - low) < Math.abs(at - high);
    (useLow ? lowField : highField).current?.focus();
    if (useLow) setLow(at); else setHigh(at);
  };

  const part = (n: number) => (n - min) / (max - min);
  const lowOnTop = part(low) > 0.5;
  const top = Math.max(1, ...(counts ?? []));

  return (
    <div {...rest} role="group" aria-label={label} className={`kui-rangeslider ${className}`.trim()}>
      <div className="hd"><b>{label}</b><output>{rangeText(format(low), format(high))}</output></div>
      {counts && (
        <div className="bars" aria-hidden="true">
          {counts.map((n, i) => { const at = min + i * step; return <i key={i} className={at >= low && at < high ? 'on' : undefined} style={{ height: `${n / top * 90}%` }} />; })}
        </div>
      )}
      <div className="tr" onPointerDown={e => { onLine.current = e.target === e.currentTarget; }} onClick={onClick}>
        <i style={{ left: `calc(12px + (100% - 24px) * ${part(low)})`, right: `calc(12px + (100% - 24px) * ${1 - part(high)})` }} />
        <input ref={lowField} type="range" min={min} max={max} step={step} value={low} aria-label={handles[0]} aria-valuetext={format(low)}
          style={{ zIndex: lowOnTop ? 2 : 1 }} onChange={e => setLow(e.target.valueAsNumber)} />
        <input ref={highField} type="range" min={min} max={max} step={step} value={high} aria-label={handles[1]} aria-valuetext={format(high)}
          style={{ zIndex: lowOnTop ? 1 : 2 }} onChange={e => setHigh(e.target.valueAsNumber)} />
      </div>
      <div className="ends" aria-hidden="true"><span>{format(min)}</span><span>{format(max)}</span></div>
      {note !== undefined && <p className="n" role="status">{note}</p>}
    </div>
  );
}
