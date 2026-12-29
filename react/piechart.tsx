// Pie chart, from kindofui: https://kindofui.suryapratik.dev/patterns/piechart
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './piechart.css';

const TEXTS = { small: 'under 1%', large: 'over 99%' };

export type PieChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** Values of 0 or more, the largest first. A value that nobody knows is null, never 0. It is not in the whole. */
  parts: readonly { label: string; value: number | null }[];
  /** Bars are better when the parts have a similar size, or when there are many. */
  as?: 'pie' | 'bars';
  /** Writes the value, for example n => `₹${n}`. Without it, people read only the percentage. */
  format?: (value: number) => string;
  /** The words after the percentage. */
  whole?: string;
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

const HEIGHT = 180, LINE = 14;

/** Places the slices and their names. Names that would touch move apart on their side of the pie. */
function layout(parts: readonly { label: string; share: number; text: string }[], width: number) {
  const long = Math.min(Math.max(width * 0.3, 62), Math.max(58, ...parts.map(p => p.text.length * 6.3 + 9))), r = Math.max(28, Math.min(74, width / 2 - long)), room = Math.floor((width / 2 - r - 9) / 6.3), out = r + 8, cx = width / 2;
  let turn = 0;
  const slices = parts.map(p => { const from = turn, to = turn += p.share * Math.PI * 2, middle = (from + to) / 2; return { ...p, from, to, middle, side: Math.sin(middle) < 0 ? -1 : 1, y: -out * Math.cos(middle), moved: false }; });
  const height = Math.max(HEIGHT, ...[1, -1].map(side => slices.filter(s => s.side === side).length * LINE + 10)), end = height / 2 - 5;
  for (const side of [1, -1]) {
    const list = slices.filter(s => s.side === side).sort((a, b) => a.y - b.y), before = list.map(s => s.y);
    list.forEach((s, i) => { s.y = Math.max(s.y, (list[i - 1]?.y ?? -Infinity) + LINE); });
    list.reverse().forEach((s, i) => { s.y = Math.min(s.y, i ? list[i - 1]!.y - LINE : end); });
    list.reverse().forEach((s, i) => { s.moved = Math.abs(s.y - before[i]!) > 2; });
  }
  const point = (angle: number, far: number) => `${(cx + far * Math.sin(angle)).toFixed(2)} ${(height / 2 - far * Math.cos(angle)).toFixed(2)}`;
  return { height, cx, r, slices: slices.map(s => {
    const x = cx + (s.moved ? s.side * Math.max(6, Math.sqrt(Math.max(0, out ** 2 - s.y ** 2)) + 4) : out * Math.sin(s.middle)), y = height / 2 + s.y;
    return { ...s, x, y, text: s.text.length > room ? s.text.slice(0, room - 1) + '…' : s.text, anchor: !s.moved && Math.abs(Math.sin(s.middle)) < 0.2 ? 'middle' as const : s.side > 0 ? 'start' as const : 'end' as const,
      line: s.moved ? `M${point(s.middle, r)}L${(x - s.side * 3).toFixed(2)} ${y.toFixed(2)}` : '', shape: `M${cx} ${height / 2}L${point(s.from, r)}A${r} ${r} 0 ${s.to - s.from > Math.PI ? 1 : 0} 1 ${point(s.to, r)}Z` };
  }) };
}

export function PieChart({ title, note, finding, controls, parts, as = 'pie', format, whole = 'of the whole', missing = 'No value', hint = 'Point at a part or tap it to read it. With the keyboard, use the arrow keys.', texts, className = '', ...rest }: PieChartProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), [ref, width] = useWidth(), size = (v: number | null) => Math.max(v ?? 0, 0), total = parts.reduce((a, p) => a + size(p.value), 0);
  const share = (p: { value: number | null }) => total ? size(p.value) / total : 0, percent = (n: number) => n > 0 && n < 0.005 ? t.small : n > 0.995 && n < 1 ? t.large : `${Math.round(n * 100)}%`;
  const drawn = as === 'bars' ? parts : parts.filter(p => share(p) > 0), left = parts.filter(p => !drawn.includes(p));
  const { on, box, mark } = useMarks(drawn.map(p => `${p.label}: ` + (p.value === null ? missing : `${percent(share(p))} ${whole}${format ? `, ${format(p.value)}` : ''}`)));

  const order = [...parts].sort((a, b) => size(b.value) - size(a.value)), first = total ? order[0] : undefined, clear = first && share(first) - (order[1] ? share(order[1]) : 0) >= 0.0999;
  const axis = ticks([first ? share(first) * 100 : 100]), top = axis.at(-1) ?? 100, pie = as === 'pie' && total > 0 && layout(drawn.map(p => ({ label: p.label, share: share(p), text: p === first && clear ? `${p.label} ${percent(share(p))}` : p.label })), width);

  return (
    <div {...rest} className={`kui-piechart ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {finding && <p className="fi" role="status">{finding}</p>}
      <div ref={ref} className="pl" role="group" aria-labelledby={id} {...box}>
        {pie ? (
          <svg viewBox={`0 0 ${width} ${pie.height}`}>{pie.slices.map((s, i) => { const main = clear && drawn[i] === first, fill = `var(${main ? '--c1' : '--rest'})`; return (
            <g key={s.label} {...mark(i)} className={on === i ? 'mk on' : 'mk'}>
              {s.share > 0.9999 ? <circle className="sl" cx={pie.cx} cy={pie.height / 2} r={pie.r} style={{ fill }} /> : <path className="sl" d={s.shape} style={{ fill }} />}
              {s.line && <path className="ld" d={s.line} />}
              <text className={main ? 'hi' : 'nm'} x={s.x} y={s.y + 4} textAnchor={s.anchor}>{s.text}</text>
            </g>); })}</svg>
        ) : as === 'bars' && parts.length ? (
          <div className="fl" style={{ '--n': '5em', '--right': first && share(first) > 0.99 ? '3.2em' : '2.6em' } as CSSProperties}>
            <div className="gr" aria-hidden="true">{axis.map(v => <i key={v} style={{ left: `${v / top * 100}%` }}><b>{v}%</b></i>)}</div>
            {parts.map((p, i) => (
              <div key={p.label} {...mark(i)} className={on === i ? 'mk rw on' : 'mk rw'}>
                <span className="nm">{p.label}</span>
                <span className="bs"><span className="br"><i className={p === first ? 'c1' : 'c0'} style={{ width: `${share(p) * 100 / top * 100}%` }} />{p.value === null ? <span className="no">{missing}</span> : p === first && <b>{percent(share(p))}</b>}</span></span>
              </div>))}
          </div>
        ) : <p className="no">{missing}</p>}
      </div>
      {/* A part without a slice is still in the text. */}
      {left.length > 0 && <p className="no">{left.map(p => `${p.label}: ${p.value === null ? missing : '0%'}`).join(', ')}</p>}
      <p className="rd">{mark(on)['aria-label'] ?? hint}</p>
    </div>
  );
}
