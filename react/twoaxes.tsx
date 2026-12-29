// Two measures, one time line, from kindofui: https://kindofui.suryapratik.dev/patterns/twoaxes
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ChangeEvent, ComponentProps, CSSProperties, PointerEvent, ReactNode } from 'react';
import './twoaxes.css';

const TEXTS = { /** The name of the slider that reads the chart. */ read: 'Read the chart point by point', index: (name: string, value: string) => `${name} ${value}` };

export type Measure = {
  name: string;
  /** One value for each time. Null when nobody knows. */
  values: readonly (number | null)[];
  /** The words after a value. Without it, the name in small letters. */
  unit?: string;
  format?: (value: number) => string;
};
/** "crossing" has the two times between which the lines cross, only with two scales. "growth" is in percent since the first time. */
export type TwoFacts = { crossing: [string, string] | null; growth: [number | null, number | null] };

export type TwoMeasuresProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title?: ReactNode;
  /** Small text next to the names, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode | ((facts: TwoFacts) => ReactNode);
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** More fields, below the chart. */
  children?: ReactNode;
  times: readonly string[];
  measures: readonly [Measure, Measure];
  /** Two scales in one chart, two charts with a scale each, or both as an index where the first time is 100. */
  view?: 'scales' | 'charts' | 'index';
  /** Where the right scale ends. It never ends below the largest value. */
  rightEnd?: number;
  /** How many times stand under the axis. */
  labels?: number;
  /** The words for a value of null. */
  missing?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Round numbers that hold all values, for example 0, 300, 600, 900. */
function ticks(values: readonly number[], fromZero = true, parts = 3) {
  if (!values.length) return [0, 1];
  const least = Math.min(...values), most = Math.max(...values), flat = most === least && !fromZero ? Math.abs(most) * 0.1 || 1 : 0;
  const low = fromZero ? Math.min(0, least) : least - flat, high = fromZero ? Math.max(0, most) || (low ? 0 : 1) : most + flat, size = 10 ** Math.floor(Math.log10((high - low) / parts));
  const step = size * ([1, 2, 3, 5].find(k => k * size * parts >= high - low) ?? 10), first = Math.floor(low / step + 1e-9), last = Math.ceil(high / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

/** One Tab stop: a range input over the plot. The arrow keys, Home, End, the mouse and a finger go from point to point. */
function useReader(count: number) {
  const last = Math.max(count - 1, 0), [part, setPart] = useState(1), now = Math.round(part * last), go = (i: number) => setPart(i / (last || 1));
  const near = (e: PointerEvent<HTMLDivElement>) => { const box = e.currentTarget.getBoundingClientRect(); if (box.width) go(Math.max(0, Math.min(last, Math.round((e.clientX - box.left) / box.width * last)))); };
  const x = (i: number) => last ? i / last * 100 : 50;
  return { now, x, plot: { onPointerMove: near, onPointerDown: near }, input: { min: 0, max: last, value: now, onChange: (e: ChangeEvent<HTMLInputElement>) => go(e.target.valueAsNumber) } };
}

/** The line, with a gap where a value is missing. */
const path = (values: readonly (number | null)[], x: (i: number) => number, y: (v: number) => number) => values.map((v, i) => v === null ? '' : `${i && values[i - 1] != null ? 'L' : 'M'}${x(i)} ${y(v)}`).join('');
/** A value with no neighbor is a dot, because a line needs two values. */
const alone = (values: readonly (number | null)[]) => values.flatMap((v, i) => v !== null && values[i - 1] == null && values[i + 1] == null ? [[i, v] as const] : []);

/** The places of a few names under the axis, always with the first and the last one. */
function few(names: readonly string[], most?: number) {
  const fit = Math.max(2, most ?? Math.min(6, Math.floor(240 / (Math.max(...names.map(n => n.length), 0) * 6.2 + 10))));
  return names.length <= fit ? names.map((_, i) => i) : Array.from({ length: fit }, (_, k) => Math.floor(k * (names.length - 1) / (fit - 1)));
}
/** A long name at an end of the axis stays inside the chart. A very long one ends with dots, and the line below the chart has all of it. */
const shift = (name: string, i: number, count: number) => {
  const cut = name.length > 16 && count > 1 ? { maxWidth: '48%', overflow: 'hidden', textOverflow: 'ellipsis' } : {};
  return count > 1 && i === count - 1 && name.length > 5 ? { ...cut, transform: 'translateX(calc(-100% + 1em))' } : i === 0 && count > 1 && name.length > 10 ? { ...cut, transform: 'translateX(-2.5em)' } : undefined;
};

/** The room for the numbers next to the plot. */
const room = (names: readonly string[], least: number) => `${Math.max(least, 1 + 0.44 * Math.max(0, ...names.map(n => n.length)))}em`;

/** Each line has a color and a dash, so people can tell the lines apart without the color. */
const LOOKS = ['a', 'b', 'c'] as const, DASHES = [undefined, '6 4', '2 3', '10 3 2 3'], look = (i: number) => LOOKS[i % 3]!, dash = (i: number) => DASHES[i % 4];
const Key = ({ i }: { i: number }) => <svg className={`ln ${look(i)}`} viewBox="0 0 22 3" aria-hidden="true"><path d="M0 1.5H22" strokeDasharray={dash(i)} /></svg>;
const whole = (n: number) => n.toLocaleString('en');
/** Where two lines cross means nothing: it comes from the scales. "charts" and "index" are the safe views. */
export function TwoMeasures({ title, note, finding, controls, children, times, measures, view = 'charts', rightEnd, labels, missing = 'No value', texts, className = '', ...rest }: TwoMeasuresProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), { now, x, plot, input } = useReader(times.length), n = times.length - 1;
  // An index needs a first value above 0.
  const both = measures.map(m => { const values = times.map((_, i) => m.values[i] ?? null), first = values[0] ?? 0; return { format: whole, unit: m.name.toLowerCase(), ...m, values, index: values.map(v => v === null || first <= 0 ? null : v / first * 100) }; });
  const known = (l: readonly (number | null)[]) => l.filter((v): v is number => v !== null), axes = both.map(m => ticks(known(m.values))), size = Math.max(...axes.map(a => a.length)), indexes = ticks(known(both.flatMap(m => m.index)), true, 5);
  // Both scales have the same number of lines, so one set of lines is right for both.
  const same = axes.map((a, k) => { const from = a[0]!, end = k && rightEnd !== undefined && rightEnd >= Math.max(...known(both[k]!.values), from) && rightEnd > from ? rightEnd : 0, step = end ? (end - from) / (size - 1) : a[1]! - from; return Array.from({ length: size }, (_, i) => Number((from + i * step).toPrecision(12))); });
  const lines = both.map((m, k) => {
    const axis = view === 'index' ? indexes : view === 'charts' ? axes[k]! : same[k]!, low = axis[0]!, high = axis.at(-1)!, room = view === 'charts' ? 42 : 100, top = view === 'charts' && k ? 58 : 0;
    return { ...m, axis, look: look(k), k, shown: view === 'index' ? m.index : m.values, y: (v: number) => top + (high - v) / (high - low) * room };
  }), [a, b] = lines as [(typeof lines)[number], (typeof lines)[number]];
  const grid = view === 'scales' ? a.axis.map((v, i) => ({ y: a.y(v), left: a.format(v), right: b.format(b.axis[i]!) })) : view === 'index' ? indexes.map(v => ({ y: a.y(v), left: whole(v), right: '' })) : lines.flatMap(m => [m.axis[0]!, m.axis.at(-1)!].map(v => ({ y: m.y(v), left: m.format(v), right: '' })));
  const apart = times.map((_, i) => { const p = a.shown[i], q = b.shown[i]; return p == null || q == null ? null : a.y(p) - b.y(q); }), k = view === 'scales' ? apart.findIndex((d, i) => { const before = apart[i - 1]; return d !== null && before != null && d * before <= 0; }) : -1;
  const facts: TwoFacts = { crossing: k > 0 ? [times[k - 1]!, times[k]!] : null, growth: both.map(m => { const last = m.index[n]; return last == null ? null : Math.round(last) - 100; }) as [number | null, number | null] };
  const words = times.length ? `${times[now]}: ${lines.map(m => { const v = m.shown[now]; return view === 'index' ? t.index(m.unit, v == null ? missing : whole(Math.round(v))) : v == null ? `${m.name} ${missing}` : `${m.format(v)} ${m.unit}`; }).join(', ')}.` : missing;

  return (
    <div {...rest} className={`kui-twoaxes ${className}`.trim()}>
      {controls}
      {title && <p className="cp">{title}</p>}
      <div className="tt"><ul className="key" id={id}>{lines.map(m => <li key={m.look}><Key i={m.k} />{m.name}</li>)}</ul>{note && <p className="sub">{note}</p>}</div>
      <div className="plot" {...plot} style={{ '--at': `${x(now)}%`, '--side': room([...grid.map(g => g.left), ...grid.map(g => g.right)], 3.2) } as CSSProperties}>
        <div className="dr" aria-hidden="true">
          {grid.map((g, i) => <i key={i} className="g" style={{ top: `${g.y}%` }}><b>{g.left}</b>{g.right && <b className="r">{g.right}</b>}</i>)}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">{lines.map(m => <path key={m.look} className={m.look} strokeDasharray={dash(m.k)} d={path(m.shown, x, m.y)} />)}</svg>
          {lines.flatMap(m => [...alone(m.shown).filter(([i]) => i !== n), ...(m.shown[n] == null ? [] : [[n, m.shown[n]] as const])].map(([i, v]) => <i key={`${m.look}${i}`} className={`d ${m.look}`} style={{ left: `${x(i)}%`, top: `${m.y(v)}%` }} />))}
          {few(times, labels).map(i => <span key={i} className={i && i < n ? 'x o' : 'x'} style={{ left: `${x(i)}%`, ...shift(times[i]!, i, times.length) }}>{times[i]}</span>)}
        </div>
        {times.length > 0 && <i className="cur" />}
        <input type="range" className="at" aria-label={t.read} aria-describedby={id} aria-valuetext={words} {...input} />
      </div>
      <p className="rd">{words}</p>
      {children}
      {finding && <p className="say" role="status">{typeof finding === 'function' ? finding(facts) : finding}</p>}
    </div>
  );
}
