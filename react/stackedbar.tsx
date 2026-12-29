// Stacked bar chart, from kindofui: https://kindofui.suryapratik.dev/patterns/stackedbar
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './stackedbar.css';

const TEXTS = { share: (percent: number, total: string, allKnown: boolean) => `${percent}% of ${allKnown ? '' : 'the known '}${total}` };

export type StackedBarChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** The names of the parts, the most important one first. Parts 1 to 3 have a color. Parts 4 to 9 have the same colors with stripes or dots. */
  parts: readonly string[];
  /** One value of 0 or more for each part. A value that nobody knows is null, never 0. */
  rows: readonly { label: string; values: readonly (number | null)[] }[];
  /** Makes all bars equally long, to compare the mix. */
  shares?: boolean;
  /** Comes after each number that people read, for example "orders". */
  unit?: string;
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  hint?: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

const LOOKS = ['c1', 'c2', 'c3', 'c1 stripes', 'c2 stripes', 'c3 stripes', 'c1 dots', 'c2 dots', 'c3 dots'];

/** Whole percentages that add up to exactly 100: the largest rests go up first. */
function percentages(values: readonly number[], total: number) {
  const exact = values.map(v => total ? v / total * 100 : 0), whole = exact.map(Math.floor), left = total ? 100 - whole.reduce((a, b) => a + b, 0) : 0;
  exact.map((v, i) => ({ i, rest: v % 1 })).sort((a, b) => b.rest - a.rest).slice(0, left).forEach(({ i }) => { whole[i] = (whole[i] ?? 0) + 1; });
  return whole;
}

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

export function StackedBarChart({ title, note, finding, controls, parts, rows, shares = false, unit = '', format = n => n.toLocaleString('en'), missing = 'No value', hint = 'Point at a part or tap it to read it. With the keyboard, use the arrow keys.', texts, className = '', ...rest }: StackedBarChartProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), [ref, width] = useWidth();
  const bars = rows.map(r => {
    const values = parts.map((_, k) => r.values[k] ?? null), known = values.map(v => Math.max(v ?? 0, 0)), total = known.reduce((a, b) => a + b, 0), lost = parts.filter((_, k) => values[k] === null);
    return { label: r.label, values, known, total, lost, percent: percentages(known, total) };
  });
  const { on, box, mark } = useMarks(bars.flatMap(r => r.values.map((v, k) => `${r.label}, ${parts[k]}: ${v === null ? missing : `${format(v)} ${unit}`.trim() + (r.total ? `, ${t.share(r.percent[k] ?? 0, format(r.total), !r.lost.length)}` : '')}`)), parts.length);

  const axis = shares ? [0, 25, 50, 75, 100] : ticks(bars.map(r => r.total), 4), top = axis.at(-1) ?? 1, name = (v: number) => shares ? `${v}%` : format(v);
  const right = Math.max(2.6, Math.max(...axis.map(v => name(v).length)) * 0.62 + 0.5), plot = Math.max(1, width - 72 - right * 12);
  const each = Math.ceil(Math.max(38, name(top).length * 6.6 + 8) / (plot / (axis.length - 1)));

  return (
    <div {...rest} className={`kui-stackedbar ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      <div className="lg">{parts.map((p, k) => <span key={p}><i className={`ky ${LOOKS[k % 9]}`} />{p}</span>)}</div>
      {finding && <p className="fi" role="status">{finding}</p>}
      <div ref={ref} className="pl" role="group" aria-labelledby={id} {...box}>
        {!rows.length ? <p className="no">{missing}</p> : <div className="fl" style={{ '--right': `${right}em` } as CSSProperties}>
          <div className="gr" aria-hidden="true">{axis.map((v, i) => <i key={v} style={{ left: `${v / top * 100}%` }}>{i % each === 0 && <b>{name(v)}</b>}</i>)}</div>
          {bars.map((r, row) => (
            <div key={r.label} className="rw">
              <span className="nm">{r.label}{r.lost.length > 0 && <small className="no">{r.lost.join(', ')}: {missing}</small>}</span>
              <span className="bs"><span className="br">
                {r.known.map((v, k) => { const i = row * parts.length + k, size = v / (shares ? r.total || 1 : top); return (
                  <span key={k} {...mark(i)} className={`mk${on === i ? ' on' : ''}${v ? '' : ' nil'}`} style={{ width: `${size * 100}%` }}>
                    <i className={LOOKS[k % 9]}>{shares && k === 0 && size * plot > 36 && <em>{r.percent[0]}%</em>}</i>
                  </span>); })}
                {(!shares || !r.total) && <b>{r.lost.length === parts.length ? missing : format(r.total)}</b>}
              </span></span>
            </div>))}
        </div>}
      </div>
      <p className="rd">{mark(on)['aria-label'] ?? hint}</p>
    </div>
  );
}
