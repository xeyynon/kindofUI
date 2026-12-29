// Scatter plot, from kindofui: https://kindofui.suryapratik.dev/patterns/scatter
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './scatter.css';

const TEXTS = { lost: (count: number, all: number) => `${count} of ${all}` };

/** How to read one value of a point. A value that nobody knows is null, never 0. */
export type Measure<Point> = { label: string; value: (point: Point) => number | null; format?: (value: number) => string };

export type ScatterPlotProps<Point> = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. The function gets r, from -1 to 1. It gets null when there is no r, for example with one point. */
  finding?: ReactNode | ((r: number | null) => ReactNode);
  /** Your own fields above the chart. */
  controls?: ReactNode;
  points: readonly Point[];
  /** The label stands at the axis, so put the unit in it. An axis has 0, but not when all values are far from 0, such as years. */
  x: Measure<Point>;
  y: Measure<Point>;
  /** A third value of 0 or more. The area of a dot follows it. */
  size?: Measure<Point>;
  /** What people read about a point. Leave it out for the labels and the values. */
  describe?: (point: Point) => string;
  /** The words for a value of null. A point needs an x and a y to have a place. A line under the chart says how many have none. */
  missing?: string;
  hint?: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Round numbers that hold all values, for example 0, 20, 40. */
function ticks(values: readonly number[], parts: number) {
  const least = Math.min(...values), most = Math.max(...values), far = least * most > 0 && Math.min(Math.abs(least), Math.abs(most)) > Math.max(Math.abs(least), Math.abs(most)) / 2, flat = most === least ? Math.abs(most) * 0.1 : 0;
  const low = far ? least - flat : Math.min(0, least), high = far ? most + flat : Math.max(0, most) || (low ? 0 : 1), size = 10 ** Math.floor(Math.log10((high - low) / parts));
  const step = size * ([1, 2, 5].find(k => k * size * parts >= high - low) ?? 10), first = Math.floor(low / step + 1e-9), last = Math.ceil(high / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

/** r says how close the points are to one straight line: 1 and -1 are a line, and 0 is no line. */
function correlation(points: readonly { x: number; y: number }[]) {
  const mean = (k: 'x' | 'y') => points.reduce((a, p) => a + p[k], 0) / points.length, mx = mean('x'), my = mean('y');
  const sum = (f: (dx: number, dy: number) => number) => points.reduce((a, p) => a + f(p.x - mx, p.y - my), 0), spread = Math.sqrt(sum(dx => dx * dx) * sum((_, dy) => dy * dy));
  return spread > 0 ? sum((dx, dy) => dx * dy) / spread : null;
}

/** The width of the box, in units of a twelfth of its text size. The server does not know it, so it starts with a guess. */
function useWidth() {
  const ref = useRef<HTMLDivElement>(null), [width, setWidth] = useState(340);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const watch = new ResizeObserver(() => { if (box.clientWidth) setWidth(Math.round(box.clientWidth * 12 / parseFloat(getComputedStyle(box).fontSize))); });
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  return [ref, width] as const;
}

/** One Tab stop for all marks. The arrow keys, Home and End go from mark to mark. Escape hides the words of a mark. */
function useMarks(words: readonly string[], row = 1) {
  const [stop, setStop] = useState(0), [on, setOn] = useState(-1), tab = Math.min(stop, words.length - 1);
  const find = (e: Element | null) => Number(e?.closest('[data-mark]')?.getAttribute('data-mark') ?? -1);
  const held = (box: Element) => find(box.querySelector('[data-mark]:focus'));
  const box = {
    onPointerOver: (e: PointerEvent<HTMLDivElement>) => { const i = find(e.target as Element); setOn(i < 0 ? held(e.currentTarget) : i); },
    onPointerLeave: (e: PointerEvent<HTMLDivElement>) => setOn(held(e.currentTarget)),
    onFocus: (e: FocusEvent<HTMLDivElement>) => { const i = find(e.target); if (i >= 0) { setStop(i); setOn(i); } },
    onBlur: () => setOn(-1),
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') setOn(-1);
      const keys: Record<string, number> = { ArrowRight: tab + 1, ArrowLeft: tab - 1, ArrowDown: tab + row, ArrowUp: tab - row, Home: 0, End: words.length - 1 }, to = keys[e.key];
      if (to === undefined || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      e.currentTarget.querySelector<HTMLElement>(`[data-mark="${to}"]`)?.focus();
    }
  };
  return { on, box, mark: (i: number) => ({ 'data-mark': i, role: 'img', 'aria-label': words[i], tabIndex: i === tab ? 0 : -1 }) };
}

export function ScatterPlot<Point>({ title, note, finding, controls, points, x, y, size, describe, missing = 'No value', hint = 'Point at a dot or tap it to read it. With the keyboard, use the arrow keys.', texts, className = '', ...rest }: ScatterPlotProps<Point>) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), [ref, width] = useWidth(), write = (m: Measure<Point>, v: number) => m.format ? m.format(v) : v.toLocaleString('en');
  // The keyboard goes from left to right.
  const dots = points.flatMap(p => { const a = x.value(p), b = y.value(p); return a === null || b === null ? [] : [{ p, x: a, y: b, size: size ? size.value(p) : null }]; }).sort((a, b) => a.x - b.x || a.y - b.y);
  const { on, box, mark } = useMarks(dots.map(d => describe ? describe(d.p) : [[x, d.x] as const, [y, d.y] as const, ...size ? [[size, d.size] as const] : []].map(([m, v]) => `${m.label}: ${v === null ? missing : write(m, v)}`).join(', ')));

  const xs = ticks(dots.length ? dots.map(d => d.x) : [0], 6), ys = ticks(dots.length ? dots.map(d => d.y) : [0], 5), long = (m: Measure<Point>, l: number[]) => Math.max(...l.map(v => write(m, v).length)) * 6.6;
  const height = 214, left = Math.max(24, long(y, ys) + 8), right = width - Math.max(10, long(x, xs) / 2), bottom = height - 36, top = 24;
  const place = (v: number, l: number[]) => { const low = l[0] ?? 0; return (v - low) / ((l.at(-1) ?? 1) - low); }, px = (v: number) => left + (right - left) * place(v, xs), py = (v: number) => bottom - (bottom - top) * place(v, ys);
  const each = Math.ceil((long(x, xs) + 8) / ((right - left) / (xs.length - 1))), cut = (s: string) => { const room = Math.floor(width / 6.3); return s.length > room ? s.slice(0, room - 1) + '…' : s; };
  const largest = Math.max(0, ...dots.map(d => d.size ?? 0)) || 1, radius = (v: number | null) => !size || v === null ? 6 : Math.max(3, 12 * Math.sqrt(Math.max(v, 0) / largest)), lost = points.length - dots.length;

  return (
    <div {...rest} className={`kui-scatter ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {finding && <p className="fi" role="status">{typeof finding === 'function' ? finding(correlation(dots)) : finding}</p>}
      <div ref={ref} className="pl" role="group" aria-labelledby={id} {...box}>
        <svg viewBox={`0 0 ${width} ${height}`}>
          <g aria-hidden="true">
            <text x="0" y="11">{cut(y.label)}</text><text x={width - 10} y={height - 4} textAnchor="end">{cut(x.label)}</text>
            {ys.map(v => <g key={v}><path className="gl" d={`M${left} ${py(v)}H${right}`} /><text x={left - 6} y={py(v) + 4} textAnchor="end">{write(y, v)}</text></g>)}
            {xs.map((v, i) => i % each === 0 && <text key={v} x={px(v)} y={bottom + 15} textAnchor="middle">{write(x, v)}</text>)}
          </g>
          {dots.map((d, i) => (
            <g key={i} {...mark(i)} className={on === i ? 'mk on' : 'mk'}>
              <circle r="12" cx={px(d.x)} cy={py(d.y)} fill="transparent" />
              <circle className={size && d.size === null ? 'dt open' : 'dt'} r={radius(d.size)} cx={px(d.x)} cy={py(d.y)} />
            </g>))}
        </svg>
      </div>
      {(lost > 0 || !points.length) && <p className="no">{missing}{lost > 0 && `: ${t.lost(lost, points.length)}`}</p>}
      <p className="rd">{mark(on)['aria-label'] ?? hint}</p>
    </div>
  );
}
