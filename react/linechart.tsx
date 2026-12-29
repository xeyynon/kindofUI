// Line chart, from kindofui: https://kindofui.suryapratik.dev/patterns/linechart
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './linechart.css';

/** One value for each time. A value that nobody knows is null, never 0. The line has a gap there. */
export type Line = { name: string; values: readonly (number | null)[] };

export type LineChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. It can depend on the lines that are on. */
  finding?: ReactNode | ((shown: Line[]) => ReactNode);
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** Lines 1 to 3 have a color. More lines have the same colors with dashes. */
  lines: readonly Line[];
  /** The names of the times, from left to right. */
  times: readonly string[];
  /** The name of the group of checkboxes that turn lines on and off. Without it there are no checkboxes. */
  choose?: string;
  /** The axis has 0. Turn this off for values that never come near 0, such as a body temperature. */
  fromZero?: boolean;
  /** Comes after each number that people read, for example "visits". */
  unit?: string;
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  /** The words when all lines are off. */
  empty?: string;
  hint?: ReactNode;
};

const COLORS = ['--c1', '--c2', '--c3'], DASHES = [undefined, '7 5', '2 5'];

/** Round numbers that hold all values, for example 0, 100, 200. */
function ticks(values: readonly number[], fromZero: boolean, parts = 5) {
  const most = Math.max(...values), least = Math.min(...values), flat = most === least && !fromZero ? Math.abs(most) * 0.1 || 1 : 0;
  const low = fromZero ? Math.min(0, least) : least - flat, high = fromZero ? Math.max(0, most) || (low ? 0 : 1) : most + flat, size = 10 ** Math.floor(Math.log10((high - low) / parts));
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

/** Each line has its name at its end. A line keeps its color and its scale when another line is off. */
export function LineChart({ title, note, finding, controls, lines, times, choose, fromZero = true, unit = '', format = n => n.toLocaleString('en'), missing = 'No value', empty = 'No line is on', hint = 'Point at the chart or tap it to read one time. With the keyboard, use the arrow keys.', className = '', ...rest }: LineChartProps) {
  const id = useId(), [ref, width] = useWidth(), [off, setOff] = useState<readonly string[]>([]);
  const all = lines.map((l, i) => ({ ...l, color: `var(${COLORS[i % 3]})`, dash: DASHES[Math.floor(i / 3) % 3], values: times.map((_, k) => l.values[k] ?? null) })), shown = all.filter(l => !off.includes(l.name));
  const known = all.flatMap(l => l.values.filter((v): v is number => v !== null));
  const { on, box, mark } = useMarks(shown.length && known.length ? times.map((time, i) => `${time}: ${shown.map(l => { const v = l.values[i] ?? null; return `${l.name} ${v === null ? missing : `${format(v)} ${unit}`.trim()}`; }).join(', ')}`) : []);

  const axis = ticks(known.length ? known : [0], fromZero), low = axis[0] ?? 0, high = axis.at(-1) ?? 1;
  const nameWidth = Math.min(width * 0.35, Math.max(...lines.map(l => l.name.length), 0) * 6 + 11), cut = (s: string) => { const room = Math.floor((nameWidth - 8) / 6); return s.length > room ? s.slice(0, room - 1) + '…' : s; };
  const height = 192, left = Math.max(24, ...axis.map(v => format(v).length * 6.6 + 7)), right = width - nameWidth, bottom = height - 20, top = 8, gap = times.length > 1 ? (right - left) / (times.length - 1) : right - left;
  const x = (i: number) => times.length > 1 ? left + gap * i : (left + right) / 2, y = (v: number) => bottom - (bottom - top) * (v - low) / (high - low);
  const draw = (values: Line['values']) => values.map((v, i) => v === null ? '' : i && values[i - 1] != null ? `L${x(i).toFixed(1)} ${y(v).toFixed(1)}` : `M${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const long = Math.max(...times.map(t => t.length), 0) * 6.4, each = Math.ceil(Math.max(30, long + 8) / gap);
  // Names that would touch move apart, first down and then up from the bottom.
  const names = shown.flatMap(l => { const last = l.values.filter((v): v is number => v !== null).at(-1); return last === undefined ? [] : [{ name: l.name, y: y(last) }]; }).sort((a, b) => a.y - b.y);
  names.forEach((n, i) => { n.y = Math.max(n.y, (names[i - 1]?.y ?? -Infinity) + 15); });
  names.reverse().forEach((n, i) => { n.y = Math.min(n.y, (names[i - 1]?.y ?? height + 7) - 15); });

  return (
    <div {...rest} className={`kui-linechart ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      {choose && <div className="ct" role="group" aria-label={choose}>{all.map(l => (
        <label key={l.name} className="ck">
          <input type="checkbox" checked={!off.includes(l.name)} onChange={e => setOff(e.target.checked ? off.filter(n => n !== l.name) : [...off, l.name])} />
          <svg className="key" viewBox="0 0 16 4" aria-hidden="true"><path className="ln" d="M0 2H16" style={{ stroke: l.color }} strokeDasharray={l.dash} /></svg>{l.name}
        </label>))}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {finding && <p className="fi" role="status">{typeof finding === 'function' ? finding(lines.filter(l => !off.includes(l.name))) : finding}</p>}
      <div ref={ref} className="pl" role="group" aria-labelledby={id} {...box}>
        <svg viewBox={`0 0 ${width} ${height}`}>
          <g aria-hidden="true">
            {axis.map(v => <g key={v}><path className={v === 0 && low < 0 ? 'gl zero' : 'gl'} d={`M${left} ${y(v)}H${right}`} /><text x={left - 6} y={y(v) + 4} textAnchor="end">{format(v)}</text></g>)}
            {times.map((t, i) => i % each === 0 && <text key={i} x={x(i)} y={height - 3} textAnchor={x(i) < long / 2 ? 'start' : x(i) + long / 2 > width ? 'end' : 'middle'}>{t}</text>)}
            {shown.map(l => <path key={l.name} className="ln" d={draw(l.values)} style={{ stroke: l.color }} strokeDasharray={l.dash} />)}
            {/* A value with no neighbor is a dot, because a line needs two values. */}
            {shown.flatMap(l => l.values.map((v, i) => v !== null && l.values[i - 1] == null && l.values[i + 1] == null && <circle key={l.name + i} r="3" cx={x(i)} cy={y(v)} style={{ fill: l.color }} />))}
            {names.map(n => <text key={n.name} className="nm" x={right + 7} y={n.y + 4}>{cut(n.name)}</text>)}
          </g>
          {shown.length > 0 && known.length > 0 ? times.map((_, i) => (
            <g key={i} {...mark(i)} className={on === i ? 'mk on' : 'mk'}>
              <rect x={Math.max(x(i) - gap / 2, 0)} y={top} width={Math.min(gap, gap / 2 + left, gap / 2 + nameWidth)} height={bottom - top} fill="transparent" />
              <path className="cr" d={`M${x(i)} ${top}V${bottom}`} />
              {shown.map(l => { const v = l.values[i] ?? null; return v !== null && <circle key={l.name} className="dt" r="5" cx={x(i)} cy={y(v)} style={{ fill: l.color }} />; })}
            </g>)) : <text x={(left + right) / 2} y={height / 2} textAnchor="middle">{all.length > shown.length ? empty : missing}</text>}
        </svg>
      </div>
      <p className="rd">{mark(on)['aria-label'] ?? hint}</p>
    </div>
  );
}
