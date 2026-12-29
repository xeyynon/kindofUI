// Wheel picker, from kindofui: https://kindofui.suryapratik.dev/patterns/wheelpick
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './wheelpick.css';

// The height of a row. It grows with the text size of the reader.
const rowOf = (el: HTMLElement) => (el.firstElementChild as HTMLElement | null)?.offsetHeight || 36;

export type WheelColumn = { label: string; values: readonly number[] };

export type WheelPickerProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'children' | 'title'> & {
  /** The name of the group, for a screen reader. */
  label: string;
  title?: ReactNode;
  hint?: ReactNode;
  columns: readonly WheelColumn[];
  /** One number for each column. Leave it out, and the component keeps them itself. */
  value?: readonly number[];
  defaultValue?: readonly number[];
  onValueChange?: (value: readonly number[]) => void;
  format?: (value: number) => string;
  /** Stands between the columns. */
  separator?: string;
};

const twoDigits = (n: number) => String(n).padStart(2, '0');

export function WheelPicker({ label, title, hint, columns, value, defaultValue, onValueChange, format = twoDigits, separator = ':', className = '', ...rest }: WheelPickerProps) {
  const [own, setOwn] = useState(defaultValue ?? columns.map(c => c.values[0] ?? 0));
  const now = value ?? own;

  const set = (column: number, next: number) => {
    if (now[column] === next) return;
    const all = columns.map((_, i) => i === column ? next : now[i] ?? 0);
    if (value === undefined) setOwn(all);
    onValueChange?.(all);
  };

  return (
    <div {...rest} role="group" aria-label={label} className={`kui-wheelpick ${className}`.trim()}>
      {title && <b className="t">{title}</b>}
      <div className="wh">
        <i className="band" aria-hidden="true" />
        {columns.map((c, i) => [
          i > 0 && <em key={`${c.label}-before`} aria-hidden="true">{separator}</em>,
          <Wheel key={c.label} column={c} value={now[i] ?? 0} format={format} onPick={n => set(i, n)} />
        ])}
      </div>
      {hint && <p className="h">{hint}</p>}
    </div>
  );
}

type WheelProps = { column: WheelColumn; value: number; format: (value: number) => string; onPick: (value: number) => void };

/** Scroll snap does the turning. The row in the middle is the value. */
function Wheel({ column: { label, values }, value, format, onPick }: WheelProps) {
  const box = useRef<HTMLDivElement>(null);
  const at = Math.max(0, values.indexOf(value));

  // Turn the wheel to the value: at the start, when the value changes, and when the wheel gets a size.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const turn = () => { if (el.offsetHeight && Math.round(el.scrollTop / rowOf(el)) !== at) el.scrollTop = at * rowOf(el); };
    turn();
    const watch = new ResizeObserver(turn);
    watch.observe(el);
    return () => watch.disconnect();
  }, [at]);

  const go = (i: number) => { const n = values[Math.max(0, Math.min(values.length - 1, i))]; if (n !== undefined) onPick(n); };

  const onKeyDown = (e: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowUp: at + 1, ArrowDown: at - 1, Home: 0, End: values.length - 1 };
    const next = moves[e.key];
    if (next !== undefined) { e.preventDefault(); go(next); }
  };

  return (
    <div ref={box} className="col" tabIndex={0} role="spinbutton" aria-label={label} aria-valuemin={values[0]} aria-valuemax={values.at(-1)} aria-valuenow={value} aria-valuetext={format(value)}
      onScroll={e => go(Math.round(e.currentTarget.scrollTop / rowOf(e.currentTarget)))} onKeyDown={onKeyDown}>
      {values.map((n, i) => <div key={n} className={i === at ? 'on' : undefined} onClick={() => go(i)}>{format(n)}</div>)}
    </div>
  );
}
