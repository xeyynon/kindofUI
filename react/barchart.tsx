// Bar chart, from kindofui: https://kindofui.suryapratik.dev/patterns/barchart
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './barchart.css';

/** A value that nobody knows is null, never 0. */
export type Bar = { label: string; value: number | null; /** The second bar of a pair, for example the year before. */ other?: number | null };

export type BarChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  bars: readonly Bar[];
  /** The names of the two bars in a pair. With names, each row also shows "other". A pair always goes to the right. */
  names?: readonly [value: string, other: string];
  /** "up" suits a few short labels, such as months. */
  direction?: 'right' | 'up';
  /** The label of the bar that matters. Leave it out for the largest value, or for the largest growth in pairs. */
  highlight?: string;
  /** Comes after each number that people read, for example "cups". */
  unit?: string;
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  hint?: ReactNode;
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

/** People compare the lengths of the bars, so the axis always has 0. */
export function BarChart({ title, note, finding, controls, bars, names, direction = 'right', highlight, unit = '', format = n => n.toLocaleString('en'), missing = 'No value', hint = 'Point at a bar or tap it to read it. With the keyboard, use the arrow keys.', className = '', ...rest }: BarChartProps) {
  const id = useId(), [ref, width] = useWidth(), up = direction === 'up' && !names;
  const say = (v: number | null | undefined) => v == null ? missing : `${format(v)} ${unit}`.trim();
  const { on, box, mark } = useMarks(bars.map(b => `${b.label}: ${names ? `${names[0]} ${say(b.value)}, ${names[1]} ${say(b.other)}` : say(b.value)}`));

  const axis = ticks(bars.flatMap(b => names ? [b.value, b.other] : [b.value]).filter((v): v is number => v != null)), low = axis[0] ?? 0, span = (axis.at(-1) ?? 1) - low;
  const at = (v: number) => `${(v - low) / span * 100}%`, long = Math.max(...axis.map(v => format(v).length));
  const score = (b: Bar) => b.value == null || names && b.other == null ? -Infinity : b.value - (names && b.other || 0);
  const best = highlight === undefined ? bars.reduce<Bar | undefined>((a, b) => score(b) > (a ? score(a) : -Infinity) ? b : a, undefined) : bars.find(b => b.label === highlight);
  // Labels that would touch are left out: every second one, every third one, and so on.
  const each = Math.ceil(Math.max(32, long * 6.6 + 8) / ((width - 92 - long * 7.4) / (axis.length - 1)));
  const left = Math.max(2.8, long * 0.56), plot = width - left * 12, column = plot / bars.length, every = Math.min(Math.ceil(bars.length / 4), Math.ceil((Math.max(...bars.map(b => b.label.length)) * 7 + 4) / column));
  // The number above a bar stays inside the plot.
  const shift = (i: number, text: string) => { const middle = (i + 0.5) * column, half = text.length * 3.7; return `calc(-50% + ${Math.max(half - middle, 0) - Math.max(middle + half - plot, 0)}px)`; };
  const lines = <div className="gr" aria-hidden="true">{axis.map((v, i) => <i key={v} className={v === 0 && low < 0 ? 'zero' : undefined} style={{ [up ? 'bottom' : 'left']: at(v) }}>{(up || i % each === 0) && <b>{format(v)}</b>}</i>)}</div>;

  return (
    <div {...rest} className={`kui-barchart ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {names && <div className="lg"><span><i className="ky c1" />{names[0]}</span><span><i className="ky c2" />{names[1]}</span></div>}
      {finding && <p className="fi" role="status">{finding}</p>}
      <div ref={ref} className="pl" role="group" aria-labelledby={id} {...box}>
        {!bars.length ? <p className="no">{missing}</p> : up ? (
          <div className="up" style={{ '--left': `${left}em` } as CSSProperties}>{lines}<div className="cs">{bars.map((b, i) => (
            <div key={b.label} {...mark(i)} className={on === i ? 'mk on' : 'mk'}>
              <span className="co">
                {b.value == null ? <b className="no" style={{ bottom: at(0) }}>–</b> : <i className={`${b === best ? 'c1' : 'c0'}${b.value < 0 ? ' neg' : ''}`} style={{ bottom: at(Math.min(b.value, 0)), height: `${Math.abs(b.value) / span * 100}%` }} />}
                {b.value != null && b === best && <b style={{ bottom: at(Math.max(b.value, 0)), translate: shift(i, format(b.value)) }}>{format(b.value)}</b>}
              </span>
              <span className="nm">{i % every === 0 && <span style={{ maxWidth: every * column - 2 }}>{b.label}</span>}</span>
            </div>))}</div></div>
        ) : (
          <div className={names ? 'fl two' : 'fl'} style={{ '--right': `${Math.max(2.6, long * 0.62 + 0.5)}em` } as CSSProperties}>{lines}{bars.map((b, i) => (
            <div key={b.label} {...mark(i)} className={on === i ? 'mk rw on' : 'mk rw'}>
              <span className="nm">{b.label}</span>
              <span className="bs">{(names ? [b.value, b.other] : [b.value]).map((v, k) => (
                <span key={k} className="br">
                  <i className={`${k ? 'c2' : names || b === best ? 'c1' : 'c0'}${v != null && v < 0 ? ' neg' : ''}`} style={{ marginLeft: at(Math.min(v ?? 0, 0)), width: `${Math.abs(v ?? 0) / span * 100}%` }} />
                  {v == null ? <span className="no">{missing}</span> : b === best && <b>{format(v)}</b>}
                </span>))}</span>
            </div>))}</div>
        )}
      </div>
      <p className="rd">{mark(on)['aria-label'] ?? hint}</p>
    </div>
  );
}
