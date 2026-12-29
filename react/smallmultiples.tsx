// Small multiples, from kindofui: https://kindofui.suryapratik.dev/patterns/smallmultiples
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './smallmultiples.css';

const TEXTS = { range: (low: string, high: string) => `${low} to ${high}` };

export type SmallMultiplesProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the charts show. */
  finding?: ReactNode;
  /** Your own fields above the charts. */
  controls?: ReactNode;
  /** One small chart for each. A value that nobody knows is null, never 0. The line has a gap there. */
  charts: readonly { name: string; values: readonly (number | null)[] }[];
  /** The names of the times, from left to right. */
  times: readonly string[];
  /** "same" lets people compare the heights. With "own", each chart has the numbers of its scale, and people compare only the shapes. */
  scale?: 'same' | 'own';
  /** Comes after each number that people read. */
  unit?: string;
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  hint?: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Round numbers that hold all values and 0, for example 0, 100, 200. */
function ticks(values: readonly number[], parts = 5) {
  const low = Math.min(0, ...values), high = Math.max(0, ...values) || (low ? 0 : 1), size = 10 ** Math.floor(Math.log10((high - low) / parts));
  const step = size * ([1, 2, 5].find(k => k * size * parts >= high - low) ?? 10), first = Math.floor(low / step + 1e-9), last = Math.ceil(high / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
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

/** All charts have the same axes. Each one shows its own line in color, and the other lines in light gray. */
export function SmallMultiples({ title, note, finding, controls, charts, times, scale = 'same', unit = '', format = n => n.toLocaleString('en'), missing = 'No value', hint = 'Point at a chart or tap it to read it. With the keyboard, use the arrow keys.', texts, className = '', ...rest }: SmallMultiplesProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), [ref, width] = useWidth(), rows = charts.map(c => ({ name: c.name, values: times.map((_, i) => c.values[i] ?? null) }));
  const numbers = (values: readonly (number | null)[]) => values.filter((v): v is number => v !== null), edges = (values: readonly (number | null)[]) => { const l = ticks(numbers(values), 4); return [l[0] ?? 0, l.at(-1) ?? 1] as const; };
  const all = edges(rows.flatMap(r => r.values)), own = scale === 'own';

  const most = width > 420 ? 3 : 2, columns = Math.max(1, Math.min(most, charts.length)), left = Math.max(26, ...own ? [] : all.map(v => format(v).length * 6.6 + 8)), gap = 14, wide = (width - left - gap * (columns - 1)) / columns, high = most > 2 ? 62 : 46;
  const line = high + 30, height = Math.ceil(charts.length / columns) * line + 16, cut = (s: string, space: number) => { const room = Math.max(2, Math.floor(space / 6.3)); return s.length > room ? s.slice(0, room - 1) + '…' : s; };
  const { on, box, mark } = useMarks(rows.map(r => `${r.name}: ${times.map((time, i) => { const v = r.values[i] ?? null; return `${time} ${v === null ? missing : `${format(v)} ${unit}`.trim()}`; }).join(', ')}`), columns);

  return (
    <div {...rest} className={`kui-smallmultiples ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {finding && <p className="fi" role="status">{finding}</p>}
      <div ref={ref} className="pl" role="group" aria-labelledby={id} {...box}>
        {!charts.length ? <p>{missing}</p> : <svg viewBox={`0 0 ${width} ${height}`}>{rows.map((r, k) => {
          const column = k % columns, x0 = left + column * (wide + gap), y0 = Math.floor(k / columns) * line + 18, [low, top] = own ? edges(r.values) : all, end = x0 + wide - 6, range = own ? t.range(format(low), format(top)) : '';
          const x = (i: number) => times.length > 1 ? x0 + (wide - 6) * i / (times.length - 1) : end, y = (v: number) => y0 + high - high * (v - low) / (top - low);
          const draw = (values: readonly (number | null)[]) => values.map((v, i) => v === null ? '' : i && values[i - 1] != null ? `L${x(i).toFixed(1)} ${y(v).toFixed(1)}` : `M${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
          const last = r.values.at(-1), known = numbers(r.values);
          return (
            <g key={r.name} {...mark(k)} className={on === k ? 'mk on' : 'mk'}>
              <rect x={x0} y={y0 - 16} width={wide} height={high + 16} fill="transparent" />
              <text className="nm" x={x0} y={y0 - 5}>{cut(r.name, wide - range.length * 6.3 - 8)}</text>
              {own && <text x={end} y={y0 - 5} textAnchor="end">{range}</text>}
              <path className="gl" d={`M${x0} ${y0}H${x0 + wide}M${x0} ${y0 + high}H${x0 + wide}`} />
              {low < 0 && top > 0 && <path className="gl zero" d={`M${x0} ${y(0)}H${x0 + wide}`} />}
              {!own && known.length > 0 && rows.map(o => o !== r && <path key={o.name} className="bk" d={draw(o.values)} />)}
              {known.length ? <path className="ln" d={draw(r.values)} /> : <text x={x0 + wide / 2} y={y0 + 15} textAnchor="middle">{missing}</text>}
              {/* A value with no neighbor is a dot, because a line needs two values. */}
              {r.values.map((v, i) => v !== null && r.values[i - 1] == null && r.values[i + 1] == null && <circle key={i} className="lone" r="3" cx={x(i)} cy={y(v)} />)}
              {last != null && <circle className="dt" r="5" cx={end} cy={y(last)} />}
              {!own && column === 0 && <><text x={left - 6} y={y0 + 4} textAnchor="end">{format(top)}</text><text x={left - 6} y={y0 + high + 4} textAnchor="end">{format(low)}</text></>}
              {k + columns >= rows.length && <><text x={x0} y={y0 + high + 14}>{cut(times[0] ?? '', wide / 2 - 6)}</text>{times.length > 1 && <text x={end} y={y0 + high + 14} textAnchor="end">{cut(times.at(-1) ?? '', wide / 2 - 6)}</text>}</>}
            </g>);
        })}</svg>}
      </div>
      <p className="rd">{mark(on)['aria-label'] ?? hint}</p>
    </div>
  );
}
